use app::models::{Company, Role, User};
use app::seeders;
use laravel::model::{create, update};
use laravel::testing::TestResponse;
use laravel::testing::prelude::*;

async fn log_in(app: &Application, email: &str, password: &str) -> TestResponse {
    app.post("/login")
        .from("/login")
        .form([("email", email), ("password", password)])
        .await
}

#[laravel::test]
async fn people_with_each_role_can_log_in_and_out(app: Application) -> laravel::Result<()> {
    let people = [
        User::factory().create().await?,
        User::factory().company_admin().create().await?,
        User::factory().platform_admin().create().await?,
    ];

    for person in people {
        let session = log_in(&app, &person.email, "password").await;
        session.assert_redirect_to("/").assert_authenticated_as(&person);

        app.get("/")
            .with_cookies_from(&session)
            .await
            .assert_ok()
            .assert_inertia()
            .component("Home")
            .equals("auth.user.name", person.name.as_str());

        app.post("/logout")
            .with_cookies_from(&session)
            .await
            .assert_redirect_to("/login")
            .assert_guest();
    }

    Ok(())
}

#[laravel::test]
async fn visitors_are_sent_to_the_login_page(app: Application) {
    app.get("/").await.assert_redirect_to("/login");

    app.get("/login").await.assert_ok().assert_inertia().component("Login");
}

#[laravel::test]
async fn a_wrong_password_is_refused(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    log_in(&app, &user.email, "not-the-password")
        .await
        .assert_redirect_back_with_errors(&["email"])
        .assert_guest();

    Ok(())
}

#[laravel::test]
async fn people_without_access_cannot_log_in(app: Application) -> laravel::Result<()> {
    let people = [
        User::factory().deleted().create().await?,
        User::factory()
            .for_(User::company, Company::factory().suspended())
            .create()
            .await?,
        User::factory()
            .for_(User::company, Company::factory().deleted())
            .create()
            .await?,
    ];

    for person in people {
        log_in(&app, &person.email, "password")
            .await
            .assert_redirect_back_with_errors(&["email"])
            .assert_guest();
    }

    Ok(())
}

#[laravel::test]
async fn being_deleted_ends_access_on_the_next_request(app: Application) -> laravel::Result<()> {
    let mut user = User::factory().create().await?;
    let session = log_in(&app, &user.email, "password").await;

    update!(user {
        deleted_at: laravel::now()
    })
    .await?;

    app.get("/")
        .with_cookies_from(&session)
        .await
        .assert_redirect_to("/login");

    Ok(())
}

#[laravel::test]
async fn a_suspended_or_deleted_company_ends_access_on_the_next_request(app: Application) -> laravel::Result<()> {
    let mut suspended = Company::factory().create().await?;
    let mut deleted = Company::factory().create().await?;
    let mut sessions = Vec::new();

    for company in [&suspended, &deleted] {
        let admin = User::factory()
            .company_admin()
            .for_(User::company, company)
            .create()
            .await?;
        sessions.push(log_in(&app, &admin.email, "password").await);
    }

    update!(suspended {
        suspended_at: laravel::now()
    })
    .await?;
    update!(deleted {
        deleted_at: laravel::now()
    })
    .await?;

    for session in sessions {
        app.get("/")
            .with_cookies_from(&session)
            .await
            .assert_redirect_to("/login");
    }

    Ok(())
}

#[laravel::test]
async fn only_a_platform_admin_can_be_without_a_company(_app: Application) {
    for role in [Role::User, Role::CompanyAdmin] {
        let created = create!(User::factory() {
            role: role,
            company_id: None::<u64>
        })
        .await;

        assert!(created.is_err());
    }

    let company = Company::factory().create().await.unwrap();
    let created = create!(User::factory().platform_admin() {
        company_id: company.id
    })
    .await;

    assert!(created.is_err());
}

#[laravel::test]
async fn emails_match_regardless_of_capital_letters(app: Application) -> laravel::Result<()> {
    let user = create!(User::factory() {
        email: "Anna.Lund@Example.com"
    })
    .await?;

    log_in(&app, "ANNA.LUND@example.COM", "password")
        .await
        .assert_authenticated_as(&user);

    let duplicate = create!(User::factory() {
        email: "anna.lund@EXAMPLE.com"
    })
    .await;

    assert!(duplicate.is_err());

    Ok(())
}

#[laravel::test]
async fn login_attempts_are_limited(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    for _ in 0..5 {
        log_in(&app, &user.email, "not-the-password").await;
    }

    log_in(&app, &user.email, "password")
        .await
        .assert_redirect_back_with_errors(&["email"])
        .assert_guest();

    app.travel(1.minute());

    log_in(&app, &user.email, "password")
        .await
        .assert_authenticated_as(&user);

    Ok(())
}

#[laravel::test]
async fn the_seeded_people_can_log_in_to_their_own_company(app: Application) -> laravel::Result<()> {
    app.seed(seeders::database).await;

    let people = [
        ("platform.admin@example.com", None),
        ("admin@nordwing.example.com", Some("Nordwing Travel")),
        ("user@nordwing.example.com", Some("Nordwing Travel")),
        ("admin@skyline.example.com", Some("Skyline Tours")),
        ("user@skyline.example.com", Some("Skyline Tours")),
    ];

    for (email, company) in people {
        let session = log_in(&app, email, "password").await;

        app.get("/")
            .with_cookies_from(&session)
            .await
            .assert_inertia()
            .equals("auth.user.company", company);
    }

    for email in ["deleted@nordwing.example.com", "deleted@skyline.example.com"] {
        log_in(&app, email, "password").await.assert_guest();
    }

    Ok(())
}

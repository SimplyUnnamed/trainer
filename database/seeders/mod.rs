use laravel::db::seeder;
use laravel::model::create;

use crate::models::{Company, Role, User};

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    create!(User::factory().platform_admin() {
        name: "Petra Admin",
        email: "platform.admin@example.com",
    })
    .await?;

    company(
        "Nordwing Travel",
        "nordwing.example.com",
        [
            ("Anna Lund", "admin", None),
            ("Jonas Berg", "user", None),
            ("Maja Holm", "maja", Some("Skywriter")),
            ("Priya Nair", "priya", Some("Window Seat")),
        ],
    )
    .await?;

    company(
        "Skyline Tours",
        "skyline.example.com",
        [
            ("Omar Haddad", "admin", None),
            ("Lea Fischer", "user", None),
            ("Tom Okafor", "tom", Some("Gate 12")),
            ("Sofia Rossi", "sofia", None),
        ],
    )
    .await
}

/// The first person listed is the Company Admin.
async fn company(name: &str, domain: &str, people: [(&str, &str, Option<&str>); 4]) -> laravel::Result<()> {
    let company = create!(Company::factory() { name: name }).await?;

    for (index, (name, mailbox, alias)) in people.into_iter().enumerate() {
        let role = if index == 0 { Role::CompanyAdmin } else { Role::User };

        create!(User::factory() {
            company_id: company.id,
            role: role,
            name: name,
            alias: alias.map(str::to_owned),
            email: format!("{mailbox}@{domain}"),
        })
        .await?;
    }

    create!(User::factory().deleted() {
        company_id: company.id,
        email: format!("deleted@{domain}"),
    })
    .await?;

    Ok(())
}

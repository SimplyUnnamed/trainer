use laravel::auth::Auth;
use laravel::hash::Password;
use laravel::inertia::{self, Page, props};
use laravel::prelude::*;
use laravel::rate_limit::Limit;

use crate::http::handlers::home;
use crate::models::User;

#[laravel::input]
#[validate(anyone)]
pub struct Credentials {
    #[transform(lowercase)]
    #[validate(required, email)]
    email: String,
    #[validate(required)]
    password: Password,
}

#[laravel::auth::page(login)]
pub async fn create() -> laravel::Result<Page> {
    // Sessions also end without a logout, by expiring or losing access...
    inertia::clear_history()?;

    Ok(inertia::render("Login", props! {}))
}

pub async fn store(auth: Auth<User>, Valid(credentials): Valid<Credentials>) -> laravel::Result<Redirect> {
    auth.attempt(&credentials.email, &credentials.password)
        .throttle(Limit::per_minute(5))
        .await?;

    Ok(Redirect::intended(home::show, ()))
}

pub async fn destroy(auth: Auth<User>) -> laravel::Result<Redirect> {
    auth.logout().await?;
    inertia::clear_history()?;

    Ok(redirect!(create))
}

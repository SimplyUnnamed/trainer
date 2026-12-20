use laravel::auth::{Authenticatable, RememberToken, UserProvider};
use laravel::db::Condition;
use laravel::hash::PasswordHash;
use laravel::model::{BelongsTo, Changes, Draft, Faker, Hooks, IntoCreate, create, factory, model, update};
use laravel::prelude::*;
use laravel::time::Timestamp;
use serde::{Deserialize, Serialize};

use crate::models::Company;

#[model(hooks)]
#[derive(Authenticatable)]
pub struct User {
    pub id: u64,
    pub company_id: Option<u64>,
    pub role: Role,
    pub name: String,
    pub alias: Option<String>,
    pub email: String,
    pub email_verified_at: Option<Timestamp>,
    #[serde(skip)]
    pub password: PasswordHash,
    #[serde(skip)]
    pub remember_token: Option<RememberToken>,
    pub deleted_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub company: BelongsTo<Option<Company>>,
}

#[derive(Clone, Copy, Debug, PartialEq, Serialize, Deserialize, Enum)]
#[serde(rename_all = "snake_case")]
pub enum Role {
    User,
    CompanyAdmin,
    PlatformAdmin,
}

impl User {
    pub fn not_deleted() -> Condition {
        User::deleted_at.is_null()
    }

    fn has_access(&self) -> bool {
        self.role == Role::PlatformAdmin || self.company.as_ref().is_some_and(Company::is_open)
    }
}

impl Hooks for User {
    async fn creating(user: &mut Draft<Self>) -> laravel::Result<()> {
        if let Some(email) = user.get(User::email).map(|email| email.to_lowercase()) {
            user.set(User::email, email);
        }

        Ok(())
    }

    async fn updating(&mut self, changes: &Changes<Self>) -> laravel::Result<()> {
        if changes.has(User::email) {
            self.email = self.email.to_lowercase();
        }

        Ok(())
    }
}

/// Finds only people with access, so that losing it also ends their sessions.
pub struct UsersWithAccess;

impl UsersWithAccess {
    async fn first(&self, condition: Condition) -> laravel::Result<Option<User>> {
        let user = User::query()
            .filter(condition & User::not_deleted())
            .with(User::company)
            .first()
            .await?;

        Ok(user.filter(User::has_access))
    }
}

impl UserProvider for UsersWithAccess {
    type User = User;

    async fn find(&self, id: &u64) -> laravel::Result<Option<User>> {
        self.first(User::id.eq(*id)).await
    }

    async fn find_for_login(&self, email: &str) -> laravel::Result<Option<User>> {
        self.first(User::email.eq(email)).await
    }

    async fn update_password(&self, user: &User, password: &PasswordHash) -> laravel::Result<()> {
        let mut user = user.clone();

        update!(user { password }).await
    }

    async fn update_remember_token(&self, user: &User, token: &str) -> laravel::Result<()> {
        let mut user = user.clone();

        update!(user { remember_token: token }).quietly().await
    }
}

#[factory(User)]
pub struct UserFactory;

impl UserFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<User> {
        create!(User {
            company: Company::factory(),
            role: Role::User,
            name: fake.name(),
            alias: None::<String>,
            email: fake.unique().email(),
            email_verified_at: laravel::now(),
            password: "password",
            deleted_at: None::<Timestamp>,
        })
    }

    pub fn company_admin(self) -> Self {
        self.state(|user, _| user.role(Role::CompanyAdmin))
    }

    pub fn platform_admin(self) -> Self {
        self.state(|user, _| user.role(Role::PlatformAdmin).company_id(None::<u64>))
    }

    pub fn deleted(self) -> Self {
        self.state(|user, _| user.deleted_at(laravel::now()))
    }

    pub fn unverified(self) -> Self {
        self.state(|user, _| user.email_verified_at(None::<Timestamp>))
    }
}

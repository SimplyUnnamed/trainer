use laravel::db::Condition;
use laravel::model::{Faker, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

#[model]
pub struct Company {
    pub id: u64,
    pub name: String,
    pub suspended_at: Option<Timestamp>,
    pub deleted_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl Company {
    pub fn not_deleted() -> Condition {
        Company::deleted_at.is_null()
    }

    pub fn is_open(&self) -> bool {
        self.deleted_at.is_none() && self.suspended_at.is_none()
    }
}

#[factory(Company)]
pub struct CompanyFactory;

impl CompanyFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Company> {
        create!(Company {
            name: fake.company(),
            suspended_at: None::<Timestamp>,
            deleted_at: None::<Timestamp>,
        })
    }

    pub fn suspended(self) -> Self {
        self.state(|company, _| company.suspended_at(laravel::now()))
    }

    pub fn deleted(self) -> Self {
        self.state(|company, _| company.deleted_at(laravel::now()))
    }
}

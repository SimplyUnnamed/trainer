use laravel::db::{Transaction, col};

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("companies", |table| {
            table.id();
            table.string("name");
            table.timestamp("suspended_at").nullable();
            table.soft_deletes();
            table.timestamps();
        })
        .await?;

    tx.schema()
        .alter("users", |table| {
            table.foreign_id("company_id").nullable().constrained();
            table.string("role").default("user");
            table.string("alias").nullable();
            table.soft_deletes();

            let is_platform_admin = col("role").eq("platform_admin");
            table.check(
                "users_company_check",
                (is_platform_admin.clone() & col("company_id").is_null())
                    | (!is_platform_admin & col("company_id").is_not_null()),
            );
        })
        .await
}

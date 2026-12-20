# Development notes

## Database: SQLite

We will use SQLite, which keeps the database in one file and needs no separate install.

> **Not applied yet.** The app is still configured for PostgreSQL. Making these changes is the first build step.

1. In `Cargo.toml`, replace the `database-postgres` feature on `laravel-rust` with `database-sqlite`.
2. In `.env` and `.env.example`, set:

   ```ini
   DB_CONNECTION=sqlite
   DATABASE_URL=sqlite://storage/app/database.sqlite?mode=rwc
   ```

   `mode=rwc` creates the file on first use.

3. In `src/config/database.rs`, rename the `postgres` connection to `sqlite` and use the URL above as its default.
4. In `.github/workflows/ci.yml`, remove the PostgreSQL service and point `DATABASE_URL` at SQLite or remove it.
5. Run `laravel migrate`, then `cargo test`.

## Build order

1. Switch to SQLite.
2. Add the models, migrations, factories, and placeholder data from the [data model](data-model.md).
3. Add login and company invitations.
4. Add exercises, attempts, and scoring.
5. Add the company leaderboard.

Each step should come with feature tests. The most important ones cover scoring, first attempt only, and company isolation.

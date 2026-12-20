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

The work is split into 20 tickets in `.scratch/training-platform/issues/`, each listing the tickets that block it. Each one adds the tables, placeholder data, and feature tests it needs.

1. Switch to SQLite (01).
2. Add login with companies and roles (02). Password reset (03), companies and users (04 to 08), and taking exercises (09) can then go ahead side by side.
3. Finish taking exercises: the other question types, the correction round, and practice (11 to 13).
4. Add deleting companies and erasing (10), the leaderboard (14), and analytics (15 and 16).
5. Add writing, publishing, fixing, copying, and archiving exercises (17 to 20).

The most important tests cover scoring, first try and first attempt only, right answers never reaching the browser early, and company isolation.

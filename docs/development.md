# Development notes

## Database: SQLite

The app uses SQLite, which keeps the database in one file and needs no separate install. The file is `storage/app/database.sqlite`, set by `DATABASE_URL` in `.env`. It is created on first use, and `laravel migrate` sets up its tables.

## Seeded accounts

A database that already has users from an earlier version cannot be migrated. Recreate it with `laravel migrate:fresh --seed`.

`laravel db:seed` creates these accounts, all with the password `password`:

| Email | Role |
| --- | --- |
| `platform.admin@example.com` | Platform Admin |
| `admin@nordwing.example.com`, `admin@skyline.example.com` | Company Admin |
| `user@nordwing.example.com`, `user@skyline.example.com` | User |

## Build order

The work is split into 20 tickets in `.scratch/training-platform/issues/`, each listing the tickets that block it. Each one adds the tables, placeholder data, and feature tests it needs.

1. Switch to SQLite (01).
2. Add login with companies and roles (02). Password reset (03), companies and users (04 to 08), and taking exercises (09) can then go ahead side by side.
3. Finish taking exercises: the other question types, the correction round, and practice (11 to 13).
4. Add deleting companies and erasing (10), the leaderboard (14), and analytics (15 and 16).
5. Add writing, publishing, fixing, copying, and archiving exercises (17 to 20).

The most important tests cover scoring, first try and first attempt only, right answers never reaching the browser early, and company isolation.

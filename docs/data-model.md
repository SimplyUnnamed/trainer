# Data model

A first outline of the tables behind the [product overview](overview.md). Only `users` exists today, without the new fields. Standard `id` and timestamp columns are left out.

```mermaid
erDiagram
    companies ||--o{ users : has
    companies ||--o{ invitations : sends
    categories ||--o{ exercises : groups
    exercises ||--o{ steps : contains
    steps ||--o| presentations : "shown as"
    steps ||--o| questions : "shown as"
    questions ||--o{ answer_options : offers
    questions ||--o{ match_pairs : offers
    users ||--o{ attempts : makes
    exercises ||--o{ attempts : receives
    attempts ||--o{ tries : records
    questions ||--o{ tries : "answered in"
```

## Tables

### Companies and users

| Table | Key columns | Notes |
| --- | --- | --- |
| `companies` | `name`, `suspended_at`, `deleted_at` | |
| `users` | `company_id`, `role`, `alias`, `deleted_at` | Added to the existing table; `role` is `user`, `company_admin`, or `platform_admin`; `company_id` is empty only for Platform Admins |
| `invitations` | `company_id`, `name`, `email`, `role`, `token_hash`, `expires_at`, `accepted_at`, `cancelled_at` | Stores only a hash of the emailed token; `company_id` is empty only for Platform Admins |

### Exercises

| Table | Key columns | Notes |
| --- | --- | --- |
| `categories` | `name` | |
| `exercises` | `category_id`, `title`, `description`, `pass_mark`, `status` | `pass_mark` is a percentage, 80 by default; `status` is `draft`, `published`, or `archived` |
| `steps` | `exercise_id`, `position`, `kind` | `kind` is `presentation` or `question` |
| `presentations` | `step_id`, `body` | Formatted text and images |
| `questions` | `step_id`, `type`, `prompt`, `explanation`, `points`, `penalty` | `type` is `true_false`, `single_choice`, `multiple_choice`, or `matching` |
| `answer_options` | `question_id`, `text`, `is_correct` | For every type except matching |
| `match_pairs` | `question_id`, `left_text`, `right_text`, `right_key` | `right_key` is random, so the right card's identifier does not reveal its match |

### Attempts

| Table | Key columns | Notes |
| --- | --- | --- |
| `attempts` | `user_id`, `exercise_id`, `number`, `score`, `passed`, `scored_at`, `completed_at` | Unique on user, exercise, and number; `score`, `passed`, and `scored_at` are empty until every question has had a first try |
| `tries` | `attempt_id`, `question_id`, `number`, `answer`, `is_correct`, `points_awarded` | Unique on attempt, question, and number; `answer` holds the submitted options or pairs; `points_awarded` is negative for a penalty and 0 after the first try |

## Rules

- **The server checks answers and calculates scores.** The browser sends only the submitted answer, one question at a time.
- **Right answers stay on the server.** Never send `is_correct`, the matching pairs, or an unearned explanation to the exercise page.
- **The server enforces the order.** It rejects answers to skipped questions, questions already answered correctly, and choices that are disabled.
- **Only attempt number 1 counts.** The leaderboard sums `score` over scored attempts where `number` is 1, including those on archived exercises, and leaves out deleted users.
- **Scores never go below zero.** The limit applies to the attempt's total; each try keeps its real penalty.
- **Companies are isolated.** Limit the leaderboard, users, invitations, and analytics to the signed-in user's company. Only Platform Admins see across companies.
- **Published exercises are locked, except for question fixes.** See [ADR 1](adr/0001-lock-published-exercises.md).
- **Question fixes apply to open attempts.** In the correction round, disable only choices that were tried and are wrong under the current right answer. Otherwise a fixed question could become impossible to answer.
- **Closed is not stored.** An attempt is closed when it is not completed and its exercise is archived.
- **Erasing is complete.** A daily scheduled task erases users and companies deleted more than 30 days ago, including their attempts and tries.

## Placeholder data

The seeder should create enough to try every rule:

- One Platform Admin
- Two companies, to check that they cannot see each other
- One Company Admin and several users in each company, some with an alias and one deleted
- Two categories and three short exercises with "Placeholder" in their titles, covering presentations and all four question types
- Attempts that are in progress, in the correction round, and completed, including a pass, a fail, a practice attempt, and a tied score

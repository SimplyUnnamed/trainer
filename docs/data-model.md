# Data model

A first outline of the tables behind the [product overview](overview.md). Only `users` exists today, without the company fields. Standard `id` and timestamp columns are left out.

```mermaid
erDiagram
    companies ||--o{ users : has
    companies ||--o{ invitations : sends
    exercises ||--o{ questions : contains
    questions ||--o{ answer_options : offers
    users ||--o{ attempts : makes
    exercises ||--o{ attempts : receives
    attempts ||--o{ attempt_answers : records
    questions ||--o{ attempt_answers : "answered in"
    answer_options ||--o{ attempt_answers : "chosen in"
```

## Tables

### Companies and users

| Table | Key columns | Notes |
| --- | --- | --- |
| `companies` | `name` | The account that users belong to |
| `users` | `company_id`, `role` | Added to the existing table; `role` is `admin` or `member` |
| `invitations` | `company_id`, `email`, `role`, `token_hash`, `expires_at`, `accepted_at` | Stores only a hash of the token sent by email |

### Exercises

| Table | Key columns | Notes |
| --- | --- | --- |
| `exercises` | `title`, `description` | Shared by all companies |
| `questions` | `exercise_id`, `prompt`, `position`, `points` | `position` sets the order |
| `answer_options` | `question_id`, `text`, `is_correct` | One correct option per question |

### Attempts

| Table | Key columns | Notes |
| --- | --- | --- |
| `attempts` | `user_id`, `exercise_id`, `number`, `score`, `completed_at` | Unique on user, exercise, and number; `completed_at` is empty until submitted |
| `attempt_answers` | `attempt_id`, `question_id`, `answer_option_id`, `is_correct`, `points_awarded` | Unique on attempt and question |

## Rules

- **The server calculates scores.** The browser sends only the chosen options.
- **Correct answers stay on the server until submission.** Never include `is_correct` in the data sent to an exercise page.
- **Only attempt number 1 counts.** The leaderboard sums `score` over completed attempts where `number` is 1.
- **Companies are isolated.** Limit the leaderboard, users, and invitations to the signed-in user's company.
- **Past scores do not change.** Results are saved with the attempt, so editing an exercise later does not alter them.

## Placeholder data

The seeder should create enough to try every rule:

- Two companies, to check that they cannot see each other
- One admin and several members in each company
- Three short multiple-choice exercises, with "Placeholder" in their titles
- Some completed attempts, including a retry and a tied score

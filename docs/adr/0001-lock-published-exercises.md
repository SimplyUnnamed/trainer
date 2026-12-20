# Lock published exercises, except for question fixes

Once an exercise is published, its steps, question types, points, and penalties are locked. Platform Admins can still fix a faulty question in place: its wording, answer choices, right answer, and explanation. Wording in presentations can be fixed too. Any other change means copying the exercise to a new draft and archiving the original. This lets us fix mistakes quickly while keeping results comparable, without the cost of versioning every exercise.

## Considered options

- **Version every exercise**: allows free editing, but every result, statistic, and leaderboard query would have to account for versions.
- **Lock everything**: simplest to reason about, but fixing one wrong answer would mean replacing the whole exercise, and users could earn points for both copies.
- **Edit anything in place**: users would be scored against different questions under the same title.

## Consequences

- For now, a question fix affects only later tries, so past results may have been scored against a faulty answer. Rescoring them is planned for later.
- To make rescoring possible, every try stores the submitted answer, and answer choices that have been used in a try are never deleted.

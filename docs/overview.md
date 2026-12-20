# Product overview

IATA Learn is a training platform for companies. Users complete exercises, earn points for right answers, and compete with their colleagues on a leaderboard.

Only logging in and out is built so far. The real training content comes later; until then we use placeholder exercises.

See also the [glossary](../GLOSSARY.md), [data model](data-model.md), and [development notes](development.md).

## Roles

| Role | Can do |
| --- | --- |
| User | Complete exercises, see their own results and answers, choose an alias, see their company's leaderboard |
| Company Admin | Everything a user can, plus manage their company's users and see their results |
| Platform Admin | Manage all companies, users, categories, and exercises, and see all results |

- Users and Company Admins belong to exactly one company. Platform Admins belong to none and never appear on a leaderboard.
- A company always has at least one Company Admin, and the platform at least one Platform Admin. The last one cannot be removed or demoted.

## Companies and access

There is no open sign-up.

- A Platform Admin creates a company together with an invitation for its first Company Admin.
- Company Admins invite users, edit their names, change their role between User and Company Admin, and delete them.
- Invited people set their own password through an emailed link. Invitations expire after 7 days and can be resent or cancelled.
- An email already used in another company is refused. If it belongs to a deleted user in the same company, the Company Admin is pointed to restoring them.
- The first Platform Admin is created with a server command. Platform Admins can invite others.

### Deleting users

A deleted user loses access and leaves the leaderboard immediately.

| Days since deletion | What can happen |
| --- | --- |
| 0–14 | A Company Admin or Platform Admin can restore them |
| 15–30 | Only a Platform Admin can restore them |
| After 30 | They and their whole training history are erased automatically |

A Platform Admin can erase a deleted user earlier.

### Suspending and deleting companies

A Platform Admin can suspend a company for any length of time. Its users cannot log in, and its data is kept. A deleted company can be restored by a Platform Admin for 30 days, then it and all its users are erased.

## Exercises

Platform Admins write the exercises, and all companies share them. Each belongs to one category, and categories have no subcategories.

An exercise is an ordered list of steps with at least one question. Each step is either:

- a **presentation**, with formatted text and images, or
- a **question**, with its own points, penalty, and explanation.

| Question type | Right when |
| --- | --- |
| True/false | The right one is chosen |
| Single choice | The one right option is chosen |
| Multiple choice | All the right options and no others are chosen |
| Matching | Every left card is paired with its one right card |

An exercise is a draft, published, or archived.

- **Publishing locks it**, except that Platform Admins can fix a faulty question in place. Other changes mean copying it to a new draft and archiving the original. See [ADR 1](adr/0001-lock-published-exercises.md).
- **A question fix affects only later tries.** Past results stay as they were for now.
- **Archiving closes unfinished attempts.** They cannot be continued. A score that is already final still counts; otherwise there is none.

## Taking an exercise

1. A user picks any published exercise. There are no assignments or due dates.
2. They go through the steps in order. They can look back at presentations but cannot skip a question.
3. Each answer is submitted to the server on its own, and the first try is final for scoring.
   - **Right:** they see the points earned and the explanation.
   - **Wrong:** they see only that it was wrong and the penalty.
4. Once every question has had a first try, the score is final, counts on the leaderboard, and is a pass or a fail.
5. In the correction round, they return to each question they got wrong and try until it is right, with no points or penalties. They then see the explanation.
6. The exercise is completed once every question has been answered correctly.

Someone who leaves partway resumes where they stopped and cannot start over. After completing an exercise, they can repeat it for practice.

Answer choices are reshuffled each time a question is shown, except true/false. Step order never changes.

### Wrong answers in the correction round

| Question type | What is disabled |
| --- | --- |
| True/false, single choice | Wrong options already chosen |
| Multiple choice | Wrongly ticked options, without saying how many right ones were missed |
| Matching | Wrong pairs already tried; correct pairs are locked in place |

## Scoring

- A right first try earns the question's points. A wrong one costs its penalty, which may be zero. There is no partial credit.
- An exercise score never goes below zero.
- The pass mark is a percentage of the exercise's maximum points, set per exercise and 80% by default.
- Only the first attempt sets the score and pass or fail. Practice attempts are tracked but never change them.

## Leaderboard

- Each company has one all-time leaderboard, ranking users by their total first-attempt score. Tied users share a rank.
- It shows everyone with at least one final score, including Company Admins.
- Users appear under their alias if they chose one, otherwise their name. Aliases are unique within a company. Company Admins also see the real name and can clear an unsuitable alias.
- Users never see people or scores from another company.
- Archiving an exercise does not change the leaderboard.

## Analytics

Every try is recorded.

**Company Admins** see two views of their own company, both filterable by category:

- **By user:** each exercise's status (not started, in progress, completed, closed), score, pass or fail, dates, and best practice score
- **By exercise:** how many users have started, completed, passed, and failed, and who they are

They do not see results for individual questions.

**Platform Admins** see the same for every company, plus question results: the answers given and which questions are most often wrong. This helps them find faulty questions, such as a wrong answer marked as right, and fix them.

## Planned for later

- **Refresher exercises:** weekly exercises built for each user from questions they have already seen, favoring ones they got wrong
- **Rescoring:** fixing a faulty question also updates the results of users who already answered it

## Not in scope yet

- Real training content
- Company-specific exercises, assignments, and due dates
- Video in presentations
- Languages other than English
- Exporting analytics
- Moving users between companies
- Rankings between companies
- Head-to-head challenges
- Billing

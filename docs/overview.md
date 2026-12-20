# Product overview

IATA Learn is a training platform for companies. Users complete exercises, earn points for right answers, and compete with their colleagues on a leaderboard.

This is an early outline, and nothing described here is built yet. The real training content comes later; until then we use placeholder exercises.

See also the [data model](data-model.md) and [development notes](development.md).

## Roles

Every user belongs to exactly one company.

| Role | Can do |
| --- | --- |
| Member | Complete exercises, see their own results, see the company leaderboard |
| Company admin | Everything a member can, plus invite users to their company |

## Main flow

1. A company admin invites someone by email.
2. The person accepts the invitation, sets a password, and joins the company.
3. They pick an exercise and answer its questions.
4. They submit, then see their score and which answers were right or wrong.
5. The company leaderboard updates.

There is no open sign-up.

## Scoring

- Each question is worth a set number of points. A right answer earns them all; a wrong or missing answer earns none.
- An exercise score is the sum of the points earned on its questions.
- Users can retry an exercise for practice, but **only the first attempt counts** towards the leaderboard.

## Competition

- Each company has one leaderboard, ranking its users by total points from first attempts.
- Users never see people or scores from another company.

## Working assumptions

These are not settled. We build on them until someone decides otherwise.

| Question | Assumption |
| --- | --- |
| What if a user leaves their first attempt unfinished? | They can resume it. It counts once submitted, and they cannot start a retry before then. |
| What types of question are there? | Multiple choice with one correct answer |
| What happens when scores are tied? | Tied users share a rank |
| What period does the leaderboard cover? | All time, with no resets |
| Do companies have their own exercises? | No, all companies share the same set |

## Not in scope yet

- Real training content
- Screens for creating and editing exercises
- Rankings between companies
- Head-to-head challenges
- Billing

# Training platform, first version

Status: ready-for-agent

## Problem Statement

Companies need to train their people and know whether the training worked. Today they have no shared place where users can take exercises, learn from their mistakes, and stay motivated, and no way for the person responsible to see who has finished and who is struggling.

The platform owner needs to serve many companies with one set of exercises, keep each company's people and results private, and find and fix faulty questions.

## Solution

A training platform where users take exercises made of presentations and questions. The server checks each answer as it is submitted. The first try earns points or costs a penalty; wrong answers are then corrected at the end until everything is right.

Users compete on a leaderboard within their company. Company Admins manage their own users and see who is passing and failing. Platform Admins manage companies, users, and exercises, and can see question results to find faults.

## User Stories

### Access

1. As an invited person, I want to set my own password through an emailed link, so that nobody else ever knows it.
2. As an invited person, I want a clear message when my link has expired or been cancelled, so that I know to ask for a new one.
3. As a User, I want to log in and out, so that my results stay private.
4. As a User, I want to reset a forgotten password, so that I can get back in without help.
5. As a Platform Admin, I want login attempts limited, so that passwords are hard to guess.
6. As the platform owner, I want to create the first Platform Admin with a server command, so that there is no public way to become one.
7. As a Platform Admin, I want to invite other Platform Admins, so that the work can be shared.
8. As the platform owner, I want the last Platform Admin to be protected from removal, so that the platform can always be managed.

### Managing companies

9. As a Platform Admin, I want to create a company together with an invitation for its first Company Admin, so that every company has someone to run it.
10. As a Platform Admin, I want to resend or replace that invitation, so that a missed email does not leave a company stuck.
11. As a Platform Admin, I want to list and rename companies, so that I can keep them in order.
12. As a Platform Admin, I want to manage the users of any company, so that I can help when a Company Admin cannot.
13. As a Platform Admin, I want to suspend a company, so that its users lose access while its data is kept.
14. As a Platform Admin, I want to resume a suspended company, so that its users can continue where they left off.
15. As a Platform Admin, I want to delete a company and be able to restore it for 30 days, so that a mistake can be undone.

### Managing users

16. As a Company Admin, I want to invite people by name and email, so that they can join my company.
17. As a Company Admin, I want to see, resend, and cancel pending invitations, so that I control who can join.
18. As a Company Admin, I want to be told when an email cannot be invited, without learning which company uses it, so that other companies stay private.
19. As a Company Admin, I want to be pointed to restoring a deleted user when I invite their email, so that their history is kept.
20. As a Company Admin, I want to edit users' names, so that they are correct.
21. As a Company Admin, I want to make a User a Company Admin or change them back, so that responsibility can be shared.
22. As a Company Admin, I want the last Company Admin to be protected from demotion and deletion, so that my company is never left without one.
23. As a Company Admin, I want to delete a user and have their access end immediately, so that leavers cannot get in.
24. As a Company Admin, I want to restore a deleted user for 14 days, so that I can undo a mistake myself.
25. As a Platform Admin, I want to restore a deleted user for 30 days, so that I can help after the Company Admin's time has passed.
26. As a Platform Admin, I want deleted users and companies erased automatically after 30 days, so that we do not keep personal data without reason.
27. As a Platform Admin, I want to erase a deleted user earlier, so that I can honor a privacy request.

### Taking an exercise

28. As a User, I want to browse published exercises by category, so that I can choose what to learn.
29. As a User, I want to see which exercises I have not started, have in progress, or have completed, so that I know what is left.
30. As a User, I want to read presentations with formatted text and images, so that I learn before being asked.
31. As a User, I want to look back at earlier presentations, so that I can check something before answering.
32. As a User, I want to answer true/false, single choice, multiple choice, and matching questions, so that practice is varied.
33. As a User, I want to know right away whether my first try was right and how many points I gained or lost, so that I know where I stand.
34. As a User, I want to see the explanation once I have answered correctly, so that I understand why.
35. As a User, I want answers shuffled each time, so that I learn the content and not the positions.
36. As a User, I want to leave and resume at the same place, so that I can fit training around work.
37. As a User, I want to see my final score and whether I passed once every question has had a first try, so that I know how I did.
38. As a User, I want to return to the questions I got wrong and correct them, so that I finish knowing the right answers.
39. As a User, I want wrong choices I have already tried to be disabled, so that I do not repeat them.
40. As a User, I want corrections to cost nothing, so that I can learn without worry.
41. As a User, I want to repeat a completed exercise for practice without changing my score, so that I can refresh my knowledge safely.
42. As a User, I want to see my past results and answers, so that I can review what I found hard.
43. As a User, I want never to score below zero on an exercise, so that trying is never worse than not trying.
44. As a Company Admin, I want to take exercises too, so that I can train alongside my colleagues.
45. As a Company Admin, I want right answers kept off the page until they are earned, so that scores can be trusted.
46. As a Company Admin, I want users to be unable to skip questions or restart a first attempt, so that scores are fair.

### Leaderboard

47. As a User, I want to see my company's leaderboard, so that I can compete with my colleagues.
48. As a User, I want tied colleagues to share a rank, so that the ranking is fair.
49. As a User, I want to choose an alias, so that I can compete without showing my name.
50. As a Company Admin, I want to see the real name behind an alias, so that I know who is who.
51. As a Company Admin, I want to clear an unsuitable alias, so that the leaderboard stays respectful.
52. As a Company Admin, I want other companies never to see our people or scores, so that our results stay private.

### Analytics

53. As a Company Admin, I want to see each user's status, score, pass or fail, and dates for every exercise, so that I know who needs help.
54. As a Company Admin, I want to see how many users have started, completed, passed, and failed each exercise, and who they are, so that I can spot hard subjects.
55. As a Company Admin, I want to filter both views by category, so that I can focus on one subject.
56. As a Company Admin, I want to see the best practice score beside the original result, so that improvement is visible.
57. As a User, I want my individual answers hidden from my Company Admin, so that I can make mistakes while learning.
58. As a Platform Admin, I want the same views for any company, so that I can support them.
59. As a Platform Admin, I want to see the answers given to each question and how often the first try is wrong, so that I can find faulty questions.

### Writing exercises

60. As a Platform Admin, I want to manage categories, so that exercises are easy to find.
61. As a Platform Admin, I want to write an exercise as a draft, so that nobody sees it before it is ready.
62. As a Platform Admin, I want to add, edit, reorder, and remove steps, so that I can shape the lesson.
63. As a Platform Admin, I want to set points, a penalty, and an explanation for each question, so that scoring matches its difficulty.
64. As a Platform Admin, I want to set a pass mark for each exercise, starting at 80%, so that passing means something.
65. As a Platform Admin, I want to preview a draft, so that I see it as users will.
66. As a Platform Admin, I want publishing refused when an exercise is incomplete, so that users never meet a broken question.
67. As a Platform Admin, I want to fix a faulty question in place, so that users stop being scored wrongly.
68. As a Platform Admin, I want other content locked after publishing, so that results stay comparable.
69. As a Platform Admin, I want to copy an exercise to a new draft, so that larger changes are easy.
70. As a Platform Admin, I want to archive an exercise, so that it can no longer be taken while its results are kept.

## Implementation Decisions

**Roles and access**

- A person has one role: User, Company Admin, or Platform Admin. Only Platform Admins have no company.
- Roles and company isolation are enforced on the server for every request.
- Deletion and suspension end access on the next request, including for people already logged in, and block password resets.
- The framework's documentation describes no built-in soft deletes. Each affected model gets one shared filter that leaves out deleted rows.
- Checks that protect the last admin must hold when two requests arrive at once.
- Invitations store only a hash of the emailed token and expire after 7 days.

**Exercises**

- An exercise is an ordered list of steps. Each step is a presentation or a question.
- Publishing locks steps, question types, points, and penalties. Wording, answer choices, right answers, and explanations can still be fixed in place, as recorded in ADR 1.
- A question fix affects only later tries. Choices used in a try are never deleted.
- Archiving keeps final scores and closes unfinished attempts. Closed is worked out from the attempt and exercise, not stored.

**Answering and scoring**

- Each answer is submitted to the server on its own. The server checks it, scores it, and decides what may be shown next.
- The page never receives right answers, matching pairs, or an explanation not yet earned. Right-hand matching cards use random identifiers so they do not reveal their match.
- The server refuses skipped questions, repeated first tries, questions already answered correctly, and disabled choices.
- Every try is stored with the submitted answer, its result, and the points awarded.
- The score, pass or fail, and scoring time are saved on the attempt once every question has had a first try. The zero limit applies to the total, so each try keeps its real penalty.
- In the correction round, choices are disabled only if they were tried and are wrong under the current right answer.

**Results**

- The leaderboard adds up final scores from first attempts, including archived exercises, and leaves out deleted users. It is worked out when viewed, with no separate totals to keep in step.
- Where an alias is set, the real name is sent only to Company Admins.
- Question results are sent only to Platform Admins, and to users for their own answers.

**Platform**

- The database moves from PostgreSQL to SQLite before anything else is built.
- Erasing runs as a daily scheduled server command.

## Testing Decisions

- A good test checks what a person or the browser can observe: the response, the page's data, the email sent, and what a later request shows. It does not check private functions or how the code is arranged.
- There is one seam: the test application. Tests send requests and run server commands through it, with mail faked and the application's clock moved to test time limits. Scoring is tested by submitting answers, not by calling a scoring function.
- Factories set up data. Reading the database directly is reserved for results no page can show, such as erased history.
- The existing welcome page and API version tests are the prior art. They already use this seam.
- These areas need the most thorough tests:
  - Scoring: all four question types, penalties, the zero limit, and the pass mark's exact edge
  - First try and first attempt only, including double submissions
  - Right answers, explanations, real names, and question results missing from the page data of anyone who should not have them
  - Company isolation on every page and action
  - Days 14 and 30 of deletion, on both sides of each limit
  - Fixing a question while someone is in the correction round

## Out of Scope

- Real training content; seeded placeholder exercises are used instead
- Refresher exercises, planned for the second version
- Rescoring past results after a question fix
- Company-specific exercises, assignments, and due dates
- Partial credit and decoy cards in matching questions
- Video in presentations
- Languages other than English
- Exporting analytics
- Moving users between companies
- Rankings between companies and head-to-head challenges
- Billing

## Further Notes

- The product overview, data model, glossary, and ADR 1 in the project docs hold the agreed rules in full. If this spec disagrees with them, stop and resolve the difference.
- Someone can earn points for both an archived exercise and its copy. This is accepted for now.
- A company has no active admin until its first invitation is accepted.
- Erasing a user lowers past totals in analytics. This is expected.
- The work is split into 20 tickets beside this spec. Every ticket must pass the formatting, lint, type, and test checks that CI runs.

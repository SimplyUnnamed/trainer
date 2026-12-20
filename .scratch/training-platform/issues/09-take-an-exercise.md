# 09: Take an exercise

**What to build:** Users and Company Admins can browse published exercises by category and take one from start to final score. It covers presentations, true/false questions, and single choice questions, with the server checking each answer.

**Blocked by:** 02 (Log in as a user of a company)

**Status:** ready-for-agent

- [ ] Only published exercises are listed, by category, with the user's own status: not started, in progress, or completed
- [ ] Platform Admins cannot take exercises
- [ ] Steps appear in order, and earlier presentations can be viewed again
- [ ] Presentations show formatted text and images, and unsafe HTML is not rendered
- [ ] A right first try shows the points and explanation; a wrong one shows only that it was wrong and the penalty
- [ ] The page data never contains right answers or an explanation not yet earned
- [ ] Single choice answers are reshuffled each time; true/false answers are not
- [ ] Skipped questions and repeated first tries are refused, including double clicks
- [ ] Leaving and returning resumes at the same place, and a first attempt cannot be restarted
- [ ] The score, never below zero, and pass or fail are saved once every question has a first try, with a test at the exact pass mark
- [ ] An exercise with every first try right is completed
- [ ] The seeder adds placeholder categories, exercises, and attempts for what this ticket supports

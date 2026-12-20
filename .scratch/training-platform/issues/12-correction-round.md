# 12: Correct wrong answers and complete the exercise

**What to build:** After the last step, users return to each question they got wrong and keep trying until it is right. The exercise is then completed.

**Blocked by:** 11 (Answer multiple choice and matching questions)

**Status:** ready-for-agent

- [ ] The final score and pass or fail are shown before the round starts
- [ ] Only questions not yet answered correctly come back, with unlimited tries
- [ ] Corrections never change points
- [ ] Choices already tried and wrong are disabled as the product overview describes for each question type, and the server refuses them too
- [ ] For multiple choice, the user is not told how many right choices they missed
- [ ] Disabling uses the current right answer, not the one at the time of the try
- [ ] A right correction shows the explanation
- [ ] Leaving and returning resumes the round
- [ ] The exercise is completed when every question has been answered correctly
- [ ] The seeder adds attempts in the correction round and completed after it

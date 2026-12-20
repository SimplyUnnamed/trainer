# IATA Learn

A training platform where companies' users complete exercises, earn points, and compete with their colleagues.

## Language

### People and companies

**Company**:
An organization whose **Users** train on the platform. It always has at least one **Company Admin**.
_Avoid_: Company account, tenant, organization

**User**:
A person who belongs to exactly one **Company** and can complete **Exercises**.
_Avoid_: Member, user account, learner, student

**Company Admin**:
A **User** who also manages the other **Users** in their **Company**.
_Avoid_: Admin (on its own), manager

**Platform Admin**:
A member of the platform owner's staff who manages all **Companies** and **Users**. They belong to no **Company**.
_Avoid_: Admin (on its own), super admin

**Alias**:
A name a **User** chooses to appear under on the **Leaderboard** instead of their own.
_Avoid_: Nickname, username

**Deleted User**:
A **User** who has been removed and has lost access, but can still be restored for a limited time before permanent deletion.
_Avoid_: Deactivated user, inactive user

**Suspended Company**:
A **Company** whose **Users** cannot log in, with all its data kept.
_Avoid_: Deleted company, inactive company

### Training content

**Category**:
A subject that groups **Exercises**. Each **Exercise** belongs to exactly one.
_Avoid_: Topic, tag

**Exercise**:
An ordered list of **Steps**, including at least one **Question**, shared by every **Company**.
_Avoid_: Course, quiz, lesson, test

**Step**:
One screen in an **Exercise**: either a **Presentation** or a **Question**.
_Avoid_: Slide, page

**Presentation**:
A **Step** that teaches something and asks for no answer.
_Avoid_: Slide, lesson

**Question**:
A **Step** that asks for an answer, which is either right or wrong as a whole. It is true/false, single choice, multiple choice, or matching.

**Explanation**:
The text on a **Question** that tells a **User** why the right answer is right.
_Avoid_: Feedback, hint

**Draft**:
An **Exercise** still being written, which **Users** cannot see.

**Published**:
An **Exercise** that **Users** can take. Its content is fixed, apart from **Question Fixes**.
_Avoid_: Live, active

**Question Fix**:
A change a **Platform Admin** makes to a faulty **Question** in a **Published** **Exercise**, such as a wrong answer marked as right.
_Avoid_: Correction (that is the **Correction Round**), edit, revision

**Archived**:
An **Exercise** that has been withdrawn, with its past results kept.
_Avoid_: Deleted, unpublished

**Refresher Exercise**:
A weekly **Exercise** built for one **User** from **Questions** they have already seen, to reinforce what they learned. Planned for the second version.
_Avoid_: Refinement exercise

### Taking an exercise

**Attempt**:
One **User**'s run through one **Exercise**, from its first **Step** to **Completed**.
_Avoid_: Session, submission

**Practice Attempt**:
Any **Attempt** at an **Exercise** after the **User**'s first. It never changes their score, **Pass** or **Fail**.
_Avoid_: Retry, retake

**Try**:
One answer submitted to one **Question** within an **Attempt**. Only the first **Try** affects the score.
_Avoid_: Attempt (that is the whole **Exercise**)

**Correction Round**:
The last part of an **Attempt**, where the **User** returns to each **Question** they got wrong until it is right.
_Avoid_: Review, retry

**Closed**:
An **Attempt** that was not **Completed** before its **Exercise** was **Archived**, and can no longer be continued.
_Avoid_: Abandoned, expired

**Completed**:
An **Attempt** in which every **Question** has been answered correctly, whether on the first **Try** or in the **Correction Round**.
_Avoid_: Finished, passed

### Scoring

**Points**:
What a **User** earns for a right first **Try** at a **Question**. Each **Question** sets its own amount.

**Penalty**:
What a **User** loses for a wrong first **Try** at a **Question**. Each **Question** sets its own amount, which may be zero.

**Score**:
The **Points** earned minus the **Penalties** taken in one **Attempt**, never below zero. It is final once every **Question** has had a first **Try**.
_Avoid_: Grade, result

**Pass Mark**:
The share of an **Exercise**'s maximum **Points** that a **Score** must reach to be a **Pass**.

**Pass** / **Fail**:
Whether the final **Score** of a **User**'s first **Attempt** reached the **Pass Mark**. It is separate from **Completed**: a **User** can complete an **Exercise** they failed.

**Leaderboard**:
The all-time ranking of one **Company**'s **Users** by the total **Score** of their first **Attempts**.
_Avoid_: Ranking, scoreboard

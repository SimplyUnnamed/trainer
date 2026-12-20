# 10: Delete companies and erase old data

**What to build:** Platform Admins can delete a company and restore it for 30 days. After that, deleted companies and users are erased for good by a daily task. A deleted user can be erased earlier to honor a privacy request.

**Blocked by:** 07 (Rename, suspend, and resume companies), 08 (Delete and restore users), 09 (Take an exercise)

**Status:** ready-for-agent

- [ ] Deleting a company ends access for its users on their next request
- [ ] Only Platform Admins can delete or restore a company, and restoring works through day 30
- [ ] Users who were already deleted stay deleted when their company is restored
- [ ] The daily task erases users and companies deleted more than 30 days ago, with their attempts, tries, and invitations
- [ ] A Platform Admin can erase a deleted user earlier, after confirming; Company Admins cannot
- [ ] An erased person's email can be invited again
- [ ] Tests cover both sides of the 30-day limit and run the task through its server command

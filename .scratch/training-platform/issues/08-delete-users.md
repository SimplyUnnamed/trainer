# 08: Delete and restore users

**What to build:** Company Admins can delete a user, whose access ends at once, and undo it for 14 days. Platform Admins can restore them for 30 days.

**Blocked by:** 05 (Invite users), 06 (Manage users)

**Status:** ready-for-agent

- [ ] A deleted user loses access on their next request and disappears from the normal user list
- [ ] Company Admins can see and restore their deleted users through day 14, and Platform Admins can through day 30
- [ ] Tests cover both sides of the day 14 and day 30 limits
- [ ] A restored user can log in again with their history intact
- [ ] Inviting the email of a deleted user in the same company points to restoring them
- [ ] The last active Company Admin of a company cannot be deleted, including by two requests at once
- [ ] Platform Admins can delete other Platform Admins, but the last active one cannot be deleted, including by two requests at once

# 04: Create a company with its first Company Admin

**What to build:** The platform owner creates the first Platform Admin with a server command. That person can list companies and create one, which emails an invitation to its first Company Admin. The invited person sets their own password and can then log in.

**Blocked by:** 02 (Log in as a user of a company)

**Status:** ready-for-agent

- [ ] The server command creates a Platform Admin who can log in
- [ ] Creating a company also creates its first Company Admin invitation, and neither is saved if the other fails
- [ ] Accepting sets a password and creates the user with the invited company and role
- [ ] A Platform Admin can resend the invitation or replace it with one for another person
- [ ] Links expire after 7 days; expired, used, and replaced links are refused with a clear message
- [ ] An invitation to a suspended or deleted company cannot be accepted
- [ ] An email already in use is refused
- [ ] Only a hash of the link's token is stored
- [ ] Users and Company Admins cannot reach these screens

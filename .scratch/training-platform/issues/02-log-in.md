# 02: Log in as a user of a company

**What to build:** A person with any of the three roles can log in, land on a home page that replaces the starter welcome page, and log out. People who should not have access are kept out. This adds companies, roles, and the first placeholder people.

**Blocked by:** 01 (Switch to SQLite)

**Status:** ready-for-agent

- [ ] Users, Company Admins, and Platform Admins can log in and out, and pages that need a login send visitors to the login page
- [ ] Only a Platform Admin can be without a company, and every other user has one
- [ ] Deleted users and users of suspended or deleted companies cannot log in
- [ ] Someone already logged in loses access on their next request after being deleted or having their company suspended or deleted
- [ ] Emails match regardless of capital letters
- [ ] Login attempts are rate limited
- [ ] The seeder creates the people and companies listed in the data model

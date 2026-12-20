# Git workflow

`main` always works. Every change reaches it through a pull request from a short-lived branch, and GitHub rejects direct pushes.

## Making a change

1. Start from an up-to-date `main`:

   ```
   git switch main
   git pull
   git switch -c 03-reset-password
   ```

   Name the branch after its ticket file. Without a ticket, use a short description, such as `fix-login-redirect`. Keep to one ticket per branch.

2. Commit as you go. Start messages with a verb and describe the result: `Add password reset`, not `added stuff`.

3. Include the ticket's update, with its boxes ticked and `Status:` set to `resolved`, in the same branch as the work.

4. Run the checks CI will run:

   ```
   cargo fmt --check
   cargo clippy --all-targets -- -D warnings
   cargo test
   npm run types:check
   npm run check
   npm run build
   ```

5. Push and open a pull request:

   ```
   git push -u origin HEAD
   gh pr create
   ```

6. Once the `Rust` and `Frontend` checks pass, squash merge it:

   ```
   gh pr merge --squash
   ```

The pull request becomes one commit on `main`, using its title and description, so write the title like a commit message. GitHub then deletes the branch.

## When main has moved on

Merge it into your branch with `git fetch` and `git merge origin/main`. The squash keeps these merges out of the history of `main`.

## Undoing a change

Use the Revert button on the merged pull request, which opens a new one. History on `main` is never rewritten.

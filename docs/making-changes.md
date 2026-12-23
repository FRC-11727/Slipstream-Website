# Making a change, step by step

Every change, big or small, follows these steps.

### Step 1: Start with an issue

Make sure your change has an [issue](https://github.com/FRC-11727/Slipstream-Website/issues). If it doesn't have one, create one first (see [section 4](issues.md)). Remember the issue number, such as `#12`.

### Step 2: Sync with `main` first

**Always do this before you start.** It downloads everyone else's latest changes so you don't work on an old copy.

```sh
git switch main
git pull origin main
```

### Step 3: Create your own branch

A branch is your own safe copy of the site. Name it `yourname/short-description`:

```sh
git switch -c alex/update-sponsor-logos
```

> **Never make changes directly on `main`.** Always use a branch.

### Step 4: Make your change

Edit the files in VS Code. Keep each change small and focused on **one** issue.

### Step 5: Test it on your computer

```sh
npm run dev
```

Open <http://127.0.0.1:4321>. The site rebuilds automatically when you save a file. Then check:

- [ ] The page you changed looks correct.
- [ ] Links and buttons work.
- [ ] Images load.
- [ ] It looks good on a phone. In your browser, press `F12`, then click the phone icon.
- [ ] If you changed the home page calendar, check that the photo frame and caption line up at phone and desktop widths, and that you can reach the last event on a phone.
- [ ] You didn't break other pages. Click around the site.

Stop the server with `Ctrl + C`, then run a final build:

```sh
npm run build
```

It should finish with a message like `built N pages → dist/` and no errors.

### Step 6: Save your work (commit)

```sh
git status
git add path/to/file-you-edited
git diff --cached
git commit -m "Update sponsor logos on sponsors page (#12)"
```

Replace `path/to/file-you-edited` with the actual file path. If you changed more than one file, run `git add` once for each one. Before committing, inspect `git diff --cached` and make sure it shows only the changes you intend to share.

Write good commit messages:

- **Good:** `Fix broken link on Join page (#8)`
- **Bad:** `stuff`, `fix`, `asdf`

### Step 7: Sync with `main` again before you share

Other people might have changed `main` while you worked. Bring in their latest changes:

```sh
git pull origin main
```

If Git reports a **conflict**, stop and ask a mentor or a lead for help (see [section 8](troubleshooting.md)).

### Step 8: Upload your branch (push)

```sh
git push -u origin alex/update-sponsor-logos
```

### Step 9: Open a pull request (PR)

1. Go to the [repository on GitHub](https://github.com/FRC-11727/Slipstream-Website). A yellow banner should offer a **Compare & pull request** button. Click it.
2. Make sure the **base** branch is `main`.
3. Fill in:
   - **Title:** what you changed.
   - **Description:** why you changed it, how you tested it, and `Closes #12` to link the issue.
   - **Screenshots:** before and after, for any visual change.
4. Click **Create pull request**.

### Step 10: Check your pull request

The goal is to practice opening and updating a pull request while you're learning. Start with a small change, and ask for help if you get stuck.

- Open the **Files changed** tab and make sure the PR includes only the edits you intended.
- Check the automated build result on the PR. If it fails, ask a mentor for help or fix it on the **same branch**, then commit and push again. The PR updates automatically.
- You can ask a teammate or mentor for feedback, but **a formal approval is not required**.

> To enforce this starter process, a repository admin can enable **Require a pull request before merging** for `main` and leave required approvals at **0**. The build check runs automatically but does not need to be a required status check.

### Step 11: Merge and clean up

Once the PR is ready, someone with merge access merges it into `main`. **Merging starts the automatic publish workflow** (see [section 5](deployment.md)). Check the live site after the workflow finishes.

GitHub may offer a **Delete branch** button on the merged PR; using it is enough. To also remove your local copy, run:

```sh
git switch main
git pull --ff-only origin main
git branch -d alex/update-sponsor-logos
```

If Git says the branch is not fully merged, don't force-delete it. This can happen when a PR is squash-merged; ask a mentor or leave the local branch in place.

You're ready for your next change. Start again at **Step 1**.

### Quick cheat sheet

```text
issue → sync main → new branch → edit → test → commit → sync main → push → PR → check build → merge → check live site
```

[Back to the table of contents](../README.md)

# Release process (TBD)

> 🚧 **This section is still being worked out.** The process is intentionally iterative; the team will refine it as it learns what works.

### Where we want to get to

```text
1. Tested       → Tested on your computer
2. Checked in   → Merged into main
3. Reviewed     → One manual review of the built site before the public sees it
4. Live         → Published to the public website
```

This needs a change to the deployment setup, because today step 2 (merge) also does step 4 (publish). Until that change is made, follow [section 5](deployment.md).

Still to decide:

- [ ] Who does the final manual review before a change goes live
- [ ] How to hold a change on `main` until it has been reviewed, for example by requiring approval on the `github-pages` deployment environment or by publishing from a separate release branch
- [ ] Whether to use a preview site for review (the workflow can already build a review branch into `/preview/` on the live site)
- [ ] Whether to batch releases (for example, publish on Sundays with the issue updates)
- [ ] How to quickly undo a bad release
- [ ] A checklist for the final review

Have an idea for improving the process? [Open an issue](https://github.com/FRC-11727/Slipstream-Website/issues/new).

[Back to the table of contents](../README.md)

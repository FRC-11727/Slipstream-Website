# How changes go live

### How it works today

```text
1. Tested     → You test it on your computer (npm run dev and npm run build)
2. Build check → GitHub Actions automatically builds the proposed change on the pull request
3. Merged      → The PR is merged into main; formal approval is not required
4. Live        → GitHub Actions automatically rebuilds and publishes the site
```

> ⚠️ **Merging into `main` starts publishing automatically.** Check your changes on the pull request before merging.

The live site is built from the `main` branch by GitHub Actions in [`.github/workflows/pages.yml`](../.github/workflows/pages.yml).

### After it goes live

1. Open the live website and check your change. Press `Ctrl + Shift + R` so you're not seeing an old copy.
2. If it looks right, comment on the issue, for example `Live and verified ✅`. If the PR said `Closes #12`, the issue closes automatically.
3. If something is broken on the live site, **tell a mentor or lead right away** and open a `critical` issue (see [section 4](issues.md#what-counts-as-critical)).

[Back to the table of contents](../README.md)

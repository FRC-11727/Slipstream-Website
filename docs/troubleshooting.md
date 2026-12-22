# When something goes wrong

| Problem | What to do |
| --- | --- |
| `npm` or `node` is not recognized | Install [Node.js](https://nodejs.org/), then **close and reopen** your terminal. |
| `npm run dev` says the port is in use | Another copy is already running. Close that terminal, or press `Ctrl + C` in it. |
| Your changes don't show up in the browser | Save the file, then hard-refresh the page with `Ctrl + Shift + R`. |
| You made changes on `main` by accident | Before committing, run `git switch -c yourname/fix-name`. Your edits move to the new branch. |
| Git reports a **merge conflict** | **Stop.** Don't guess. Ask a mentor or lead to help you resolve it. |
| `git push` is rejected | Run `git pull origin main`, fix any conflicts, then push again. |
| You're unsure about anything | Ask in the team channel, or open an issue and tag a lead. |

[Back to the table of contents](../README.md)

# Local setup and testing

Install and download the project once per computer. Run the preview and build check whenever you work on a change.

1. **Install the tools**
   - [Git](https://git-scm.com/downloads)
   - [Node.js](https://nodejs.org/) (version 22 or newer)
   - [VS Code](https://code.visualstudio.com/) (recommended editor)
2. **Check that Node.js and npm are ready.** Open a terminal and run:
   ```sh
   node --version
   npm --version
   ```
   Node should show version 22 or newer. If either command is not recognized, restart your terminal. If it still does not work, ask a mentor for help installing Node.js.
3. **Get access to GitHub.** Make a GitHub account, then ask a mentor to add you to the `FRC-11727` organization.
4. **Tell Git who you are.** Open a terminal and run:
   ```sh
   git config --global user.name "Your Name"
   git config --global user.email "you@example.com"
   ```
5. **Download (clone) the repository:**
   ```sh
   git clone https://github.com/FRC-11727/Slipstream-Website.git
   cd Slipstream-Website
   ```
6. **Start the local website preview:**
   ```sh
   npm run dev
   ```
   Open <http://127.0.0.1:4321> in your browser. You should see the website. Keep the terminal open while you use the preview; press `Ctrl + C` there to stop it.
7. **Check that the site builds:**
   ```sh
   npm run build
   ```
   A successful build prints `built N pages → dist/`. This project does not have a separate unit-test suite; the build check also runs automatically on each pull request.

[Back to the table of contents](../README.md)

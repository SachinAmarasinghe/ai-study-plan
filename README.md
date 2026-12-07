# AI Application Engineer Study Plan

A small static site for tracking your study plan: checklists, notes, progress bars, current week and dark mode. Progress syncs across devices through a private GitHub Gist.

Files: `index.html`, `style.css`, `app.js`. No build step.

## 1. Host it on GitHub Pages (free)

1. Create a new GitHub repository, for example `ai-study-plan`.
2. Upload `index.html`, `style.css` and `app.js` to the repository root.
3. Go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then save.
4. After a minute your site is live at `https://<your-username>.github.io/ai-study-plan/`.

You can also open `index.html` directly from your computer to try it first.

## 2. Turn on sync across devices

1. On GitHub, go to **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Give it a name and an expiry date. Under **Account permissions**, set **Gists** to **Read and write**. Leave everything else as **No access**.
3. Copy the token.
4. On the site, click **Sync**, paste the token, leave **Gist ID** empty, and click **Save & sync**. A private gist is created and its ID is shown.
5. On each other device (phone, laptop), open the site, click **Sync**, paste the same token **and** the Gist ID, then **Save & sync**. That device loads your saved progress.

How it works: every change is saved in the browser right away and sent to the gist about 1.5 seconds later. When you switch back to the tab, it checks the gist for newer changes. If two devices change things at the same time, the most recent save wins.

Security notes:
- The token is stored only in your browser's local storage, never in the repository. Don't commit it.
- Because the token can only touch gists, the worst case if it leaks is someone reading or editing your gists. Set an expiry date and revoke it on GitHub if needed.
- A "secret" gist is unlisted, not encrypted. Anyone with its URL can view it, so don't put private information in your notes.

## 3. Change the plan

Edit the `PLAN` list at the top of `app.js`. Each resource and task has an `id`. Progress is saved by id, so keep ids unchanged when you edit wording, and give new items new ids. Change the start date from the **Sync** settings dialog.

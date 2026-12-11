# Updating the site from a zip

Each time you get a new zip of the project, use this to update your GitHub repo cleanly. Vercel redeploys automatically when you push.

## One-time setup on your PC

1. Install [Git](https://git-scm.com/downloads) (and optionally [GitHub Desktop](https://desktop.github.com), which does the same thing with buttons).
2. Clone your repo once: `git clone https://github.com/<you>/<repo>.git` (GitHub Desktop: File > Clone repository).

## Every update

1. **Download and unzip** the new `nexahub.zip` into a temporary folder.
2. **Empty your repo folder, but keep the hidden `.git` folder.** Delete everything else inside it (index.html, css, js, img, docs, scripts, README.md). This matters: if you only copy over the top, files that were deleted in the new version (for example removed projects or old posts) would stay behind.
   - Tip: on Windows enable *View > Hidden items*; on Mac press Cmd+Shift+. to see `.git`. Do not delete it.
3. **Copy the zip's contents into the repo folder.** `index.html` should sit directly in the repo folder, not inside another folder.
4. **Check what changed:** `git status` (or look at the Changes list in GitHub Desktop). Added, modified and deleted files should match what you expect.
5. **Commit and push:**
   ```bash
   git add -A
   git commit -m "Update site"
   git push
   ```
   GitHub Desktop: write a summary, click *Commit to main*, then *Push origin*.
6. Wait about a minute, then check your Vercel URL.

## Notes

- `nexahub-preview.html` is only for previewing on your phone. It is in `.gitignore`, so it is never pushed.
- Your own images in `img/projects/` are not in the zip unless they were there when it was made. Keep a copy of any images you add yourself before step 2, and put them back after step 3.
- If you edited files on your PC since the last zip, commit those first (`git add -A && git commit -m "My edits"`), and tell me which files changed so I can include them.
- Made a mistake? `git restore .` before committing, or `git revert HEAD` after.

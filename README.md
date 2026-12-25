# negdiagnostic

Problem with your 35mm negative? Use this tool to figure out what went wrong and how to fix it!

## About this page

A small, standalone web page that walks a beginner through why a 35mm film
photo didn't come out, one question at a time, and ends on a result with a
slot for a short video. No AI, no tracking, no build step, no frameworks:
three plain files that work anywhere static files can be hosted.

| File | What it holds |
|---|---|
| `index.html` | The page itself: layout, wording that never changes, and all the CSS (colours are at the top). |
| `tree.js` | Every question, answer and result. This is the file you'll edit. |
| `app.js` | The logic that steps through the tree. You shouldn't need to touch it. |

To try it on your computer, just double-click `index.html`.

## Editing the questions and results

Open `tree.js` in any text editor. The comment at the top explains the two
kinds of entries:

- A **question** has `question`, optional `note` and `tip`, and a list of
  `answers`. Each answer has a `label` (the button text) and `next` (the id of
  the entry it leads to).
- A **result** has `result` (its name), `kind`, `explain`, `spot` (how to
  spot it yourself next time), `fix`, and for ambiguous results `candidates`
  and `narrow`. `related` adds buttons that jump to another branch.

Ids are lowercase letters, numbers and hyphens. To add a new branch, add a
question, point an existing answer's `next` at it, and give each of its
answers a result. If a `next` points at an id that doesn't exist, that button
will just send people back to the start page, so it's worth double-checking
spelling.

The `site` block at the top sets the page title, the byline and the link to
your website.

## Adding a video

1. Upload the video to YouTube as **Unlisted**.
2. Copy its link, for example `https://youtu.be/AbCdEfGhIjK`.
3. In `tree.js`, find the result and paste the link (or just the 11-character
   ID) between the quotes: `youtube_id: "https://youtu.be/AbCdEfGhIjK"`.

The page embeds it with YouTube's privacy-enhanced (no-cookie) player and adds
a "Watch on YouTube" link underneath. Results without a video show a tidy
"coming soon" panel.

Some results are reached from several questions (lens flare, for one), so a
single video covers all of them.

Unlisted videos can be embedded; just make sure **Allow embedding** is left on
in the video's YouTube settings.

## Linking straight to a result

Every screen has its own address: `your-page/#flare`, `your-page/#reciprocity`
and so on, using the id from `tree.js`. You can put these links in your video
descriptions or on your website.

## Putting it on GitHub Pages (free)

1. Sign in to GitHub (or make a free account) and create a new **public**
   repository, for example `film-troubleshooter`.
2. Upload `index.html`, `tree.js` and `app.js` (and this README if you like)
   with **Add file → Upload files**, then **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", choose
   **Deploy from a branch**, pick `main` and `/ (root)`, and **Save**.
4. After a minute or two the page appears at
   `https://YOUR-USERNAME.github.io/film-troubleshooter/`.
5. Link to that address from your Format site.

To change anything later, edit the file on GitHub (the pencil icon) and commit;
the live page updates within a minute or two.

A custom address such as `troubleshoot.ryanjacobsphoto.com` is possible too:
GitHub Pages supports custom domains, and it needs one DNS record at your
domain provider.

## Privacy

The page sets no cookies and runs no analytics. It makes two outside
requests: the Archivo font from Google Fonts (delete the two `fonts.googleapis`
lines in `index.html` to use the system font instead) and YouTube's no-cookie
player, only on results that have a video.

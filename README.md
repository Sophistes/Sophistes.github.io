# Heather Kent's portfolio

A plain HTML, CSS and JavaScript website. There is nothing to install or build.

## Put it online with GitHub Pages

1. On github.com, create a new public repository. Name it `YOUR-USERNAME.github.io` to get the address `https://YOUR-USERNAME.github.io`. Any other name also works and gives you `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.
2. In the new repository choose **uploading an existing file**, then drag in everything from inside this folder (not the folder itself). `index.html` must be at the top level.
3. Choose **Commit changes**.
4. Go to **Settings**, then **Pages**. Under **Branch** pick `main` and `/ (root)`, then **Save**.
5. Your site is usually live within a few minutes. The address appears on that same page.

## Change things later

| To change | Edit |
| --- | --- |
| Projects, case studies, photos, books | `content.js` |
| Headline, About, education, contact, the phishing email | `index.html` |
| Colors | the top of `styles.css` |
| The explanations in the phishing game | the top of `script.js` |
| The recruiter conversation | `CHAT` at the top of `extras.js` |
| The flight path stops | `My flight path so far` in `index.html` |
| The dispatch scenario and its rules | `dispatch.js` |
| The elementary zone | `classroom.js` |
| Pictures | add them to `images/` and use the file name in `content.js` |

Each case study has its own link you can send to people, for example `/#project-phishing-emails`.

## Hosted elsewhere

The Storyline lessons stay on your Amazon S3 bucket, the documents on Google Drive and the video on YouTube. Keep those shared publicly, or they will stop appearing here.

## If a change doesn't show up

Browsers keep old copies of files for a while. After editing a `.js` or `.css` file, raise its number in `index.html`, for example `content.js?v=3` to `content.js?v=4`.

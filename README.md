# IronBCorporation – Games site

Static GitHub Pages site for IronBCorporation's mobile games, served at **https://ironb2412.github.io**.

## Contents
| Path | What it is |
|---|---|
| `index.html` | Landing page listing every game with a short description and links. |
| `rollrush/index.html` | **Roll Rush** download page (bio link for Instagram, Facebook, YouTube, TikTok): icon, preview, Google Play button. |
| `rollrush/privacy_policy.html` | Privacy policy for **Roll Rush** (endless ball runner). |
| `jellyhop/privacy_policy.html` | Privacy policy for **Jelly Hop** (one-touch hop platformer). |
| `orbithop/index.html`, `orbithop/game.js` | **Orbit Hop**, a playable browser game (plain JavaScript + Canvas, all art and sound generated in code). |
| `orbithop/privacy_policy.html` | Privacy policy for Orbit Hop. |
| `play.js`, `img/google-play-badge.png` | Shared Google Play button: `<a class="play" data-package="<package>">`. On Android it opens the Play Store app directly (intent link), even inside Instagram/Facebook/TikTok's browsers; elsewhere the Play web page. The badge is Google's official image, unchanged. |
| `app-ads.txt` | Authorized ad sellers file, required by ad networks for the published apps. |
| `.nojekyll` | Disables Jekyll so files are served as-is. |

## Updating
Edit the HTML files directly and push to `main`; GitHub Pages publishes the site automatically. Add a new game by creating a folder with its privacy policy and adding a card to `index.html`. Once it is on Google Play, give the card a `play` button with its package name, and copy `rollrush/index.html` as its download page (bio link: `https://ironb2412.github.io/<game>/`).

Contact: support.ironbcorp@gmail.com

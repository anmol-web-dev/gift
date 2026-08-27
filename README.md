# Raksha Bandhan: Bonds Tied Forever

A static, cinematic Raksha Bandhan gift experience made with HTML, CSS, and vanilla JavaScript. It has no build step, backend, login, or database.

## Structure

- `index.html` - semantic page structure, SEO metadata, and favicon
- `css/style.css` - responsive visual system, CSS illustrations, and motion
- `js/script.js` - configuration, interactions, particles, graceful media fallbacks
- `assets/images/` - optional memory photos
- `assets/music/` - optional `rakhi.mp3`

## Run locally

Open `index.html` directly in a browser. For a local server, run `python3 -m http.server` from this folder and visit `http://localhost:8000`.

## Customize

Edit the `rakhiConfig` object at the top of `js/script.js` to change the message, letter, gift text, music path, photo paths, and captions. Add photos as `memory-01.jpg` through `memory-06.jpg` inside `assets/images/`. Add the optional music file at `assets/music/rakhi.mp3`. Missing photos become elegant abstract placeholders and missing music is ignored without errors.

Colors and typography are CSS variables at the top of `css/style.css`. Animation timings and particle counts are kept near the relevant interaction in `js/script.js`; reduced-motion preferences are respected automatically.

## Deploy to Vercel

Import this folder as a Vercel project, choose **Other** or no framework, and leave the build command empty. The output directory is the project root. You can also deploy with the Vercel CLI using `vercel` from this directory.

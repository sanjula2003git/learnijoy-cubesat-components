# CubeSat Structure and Core Components

Static interactive lesson for the Learnijoy space-engineering blog prototype. The page uses a content-first layout designed to be embedded intact in a Blogger post.

## Contents

- `index.html` — accessible lesson interface
- `app.js` — Three.js model loading, camera moves, highlights, navigation, and narration
- `styles.css` — responsive presentation
- `models/learnijoy-cubesat-v1.glb` — original CubeSat model
- `audio/` — six narration tracks
- `vendor/` — local Three.js runtime; no CDN is required
- `embed.html` and `embed.css` — compact article media block containing only the 3D viewer, component controls, and narration
- `blogger-article-template.html` — Blogger-native article content with the compact 3D media block in place of a wide image

## Preview locally

Serve this directory through a local web server; browser security rules prevent loading the GLB directly from a `file://` address.

Example:

```powershell
node serve.mjs
```

Then visit `http://127.0.0.1:4173/`.

## Embed the exact layout in Blogger

The live lesson is available at <https://learnijoy-cubesat-components.vercel.app/>. To show the complete page inside a Blogger post without losing its design or interaction, switch the post editor to **HTML view** and paste the contents of `blogger-embed-snippet.html`.

The introduction remains above the 3D explorer inside the embedded page. Component buttons remain beside the model, and narration stays in its own audio panel. Browser audio begins only after a learner clicks the lesson or audio control.

Basic embed:

```html
<iframe
  src="https://learnijoy-cubesat-components.vercel.app/"
  title="CubeSat structure and core components"
  width="100%"
  height="2850"
  style="border:0"
  scrolling="no"
  loading="lazy"
  allow="autoplay; fullscreen"
  allowfullscreen>
</iframe>
```

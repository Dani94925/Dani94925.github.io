# Dani An · Animated link-in-bio page

A personal link page for my Instagram and Threads bio, built from scratch with plain HTML, CSS and JavaScript. No frameworks, no build step and no backend: it is a static site hosted on GitHub Pages.

**Live:** https://dani94925.github.io

<p align="center">
  <img src="docs/demo.gif" alt="Demo: star explosion, rolling photo, waving name and the footballer kick" width="300">
</p>

## Screenshots

| Phone | The kick | Share panel |
|---|---|---|
| <img src="docs/phone.png" width="240" alt="Phone view"> | <img src="docs/kick.png" width="240" alt="Footballer kicking the photo"> | <img src="docs/share.png" width="240" alt="Share panel"> |

<img src="docs/desktop.png" alt="Desktop view" width="100%">

Full-quality video: [docs/demo.mp4](docs/demo.mp4)

## Features

- **Star explosion intro:** 160 particles, a flash and two shockwave rings when the page opens
- **Rolling photo:** the profile circle rolls in from the left and settles in the center
- **Waving name:** each letter of the name waves in sequence on load
- **Footballer animation:** an SVG character runs in, kicks the photo across the screen, waits for it to roll back, then runs off. Tapping the photo makes it bounce and brings him back for another kick
- **Living background:** drifting nebula, twinkling stars, floating planets and flying UFOs
- **Share panel:** copy link, WhatsApp, Messages, Email, X, Facebook, plus the device share sheet. Works inside Instagram's in-app browser and strips tracking codes from the shared link
- **Responsive:** built for phones first and works on any screen size
- **Accessible:** keyboard focus styles, labelled buttons, and a still version for anyone with reduced motion turned on

## Tech stack

| Language / tool | Used for |
|---|---|
| **HTML5** | Page structure and security policy |
| **CSS3** | Layout, glassmorphism buttons, keyframe animations, responsive design |
| **JavaScript (ES2020)** | Rendering links from a config file, particle effects, the footballer sequence, share panel |
| **SVG** | Icons, the footballer character, UFOs |
| **Web Animations API** | The multi-step kick sequence (`element.animate()` with `await …finished`) |
| **Web Share & Clipboard APIs** | Native sharing and copy-to-clipboard with fallbacks |
| **GitHub Pages** | Hosting with HTTPS |

## Code

<img src="docs/code-kick.png" alt="The kick sequence in app.js" width="100%">

The kick sequence chains animations with `async`/`await`: run in, wind up, strike, launch the photo along a keyframed path, then run off.

| Config-driven links | Bounce keyframes |
|---|---|
| <img src="docs/code-config.png" alt="config.js" width="100%"> | <img src="docs/code-css.png" alt="style.css bounce animation" width="100%"> |

| Output escaping and URL allow-list | Security headers |
|---|---|
| <img src="docs/code-security.png" alt="Escaping and URL checks in app.js" width="100%"> | <img src="docs/code-html.png" alt="index.html head with Content Security Policy" width="100%"> |

## Process

1. **Design:** started from a cosmic look: purple and magenta nebula, planets and glowing glass buttons.
2. **Structure:** separated content from code. All names and links live in `config.js`, and `app.js` renders them, so updating a link never means touching the logic.
3. **Motion:** layered the animations in order: explosion, photo roll-in, staggered buttons, waving name, then the footballer.
4. **Interaction:** added the tap-to-bounce photo and the replayable kick, guarded so taps during a kick don't stack animations.
5. **Sharing:** replaced the basic share button with a panel that also works in in-app browsers, where the native share sheet is often missing.
6. **Security:** added a Content Security Policy, escaped all rendered text, and allow-listed link types (see below).
7. **Testing:** checked phone and desktop sizes in a headless browser, fixed a horizontal-scroll bug on phones caused by the off-screen animation, and tested the page with deliberately malicious config values.
8. **Deploy:** static files pushed to GitHub Pages with HTTPS enforced.

## Security

- **Content Security Policy:** only this site's own scripts run. Inline scripts, frames, plugins, form submissions and outgoing requests are blocked.
- **Escaped output:** every name, bio and title is inserted as text, so HTML or `<script>` in the config is displayed, never executed.
- **Link allow-list:** only `https:`, `http:`, `mailto:` and `tel:` links are rendered. `javascript:` and other schemes become dead links.
- **Safe external links:** all open with `rel="noopener noreferrer"`.
- **No secrets:** nothing private is stored in the repository, and the photo was re-encoded without location metadata.

## Project structure

```
index.html   page shell and security policy
config.js    name, bio, photo and links
app.js       rendering, animations and share panel
style.css    styles and keyframes
photo.jpg    profile photo
docs/        screenshots, demo video and GIF
```

## Run locally

```bash
git clone https://github.com/Dani94925/Dani94925.github.io.git
cd Dani94925.github.io
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Edit the links

Open `config.js`, change the text between the quotes, and commit. GitHub Pages republishes in about a minute.

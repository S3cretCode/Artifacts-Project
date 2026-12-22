# 400 Years of Canadian Technology

I built this interactive slideshow for my Interdisciplinary Studies project to look at Canadian history through five objects across four centuries, using the historical thinking lens of Continuity and Change. I kept the stack as plain HTML, CSS, and JavaScript with no build step so it loads quickly and is easy to present in any browser.

**Live Site:** https://artifacts-project.vercel.app

## What Is Included

The exhibition pairs a photo gallery (with a quick hidden note) and an artifact record for each object, connecting each one to Murray Sinclair's four guiding questions about identity:

1. **Birchbark Canoe (1600s-1700s):** First Peoples and Nouvelle-France ("Where do I come from?")
2. **Steam Locomotive, "Toronto" Engine (1853):** British North America ("Where am I going?")
3. **Hydroelectric Generator Turbine (1906):** Becoming a Sovereign Nation ("Why am I here?")
4. **Canadarm / SRMS (1981):** Achievements and Challenges ("Who am I?")
5. **BlackBerry Smartphone, RIM 6210 (2003):** Defining Contemporary Canada ("Who am I?")

## Features & Controls

- **Keyboard:** Use the arrow keys or `Space` to move through slides, press `F` for fullscreen, and press `Escape` to close the menu or dismiss a "Did You Know?" note.
- **Fullscreen Button:** A circular toggle in the top-right corner sits next to the menu button so you can go fullscreen straight from the page.
- **Gallery Reveals:** Advancing on a gallery slide splits the photos apart and shows a short "Did You Know?" card before moving to the object record.
- **Era Transitions:** Moving between different historical eras plays a short grandfather clock transition.
- **Mobile & Touch:** On smaller screens, you can open the navigation overlay, swipe horizontally or vertically, tap to advance, and scroll inside text-heavy slides.
- **Works Cited:** All sources are formatted in MLA 9 with hanging indents and working outbound links.

## Project Structure

```text
Artifacts-Project/
├── index.html                           # 17-slide exhibition markup
├── styles/
│   └── main.css                         # Dark-and-gold theme, animations, and responsive rules
├── scripts/
│   ├── navigation.js                    # Slide state, controls, swipe gestures, and clock transitions
│   └── background.js                    # Subtle ambient canvas particles
├── assets/
│   ├── favicon.svg                      # Site icon
│   └── images/
│       ├── birchbark-canoe.png
│       ├── canoe-stitching-detail.png
│       ├── canoe-waterway.png
│       ├── locomotive-wheel-detail.png
│       ├── hydro-copper-coils.png
│       ├── hydro-turbine.png
│       ├── canadarm-cargo-bay.png
│       ├── canadarm-satellite.png
│       ├── blackberry-6210.png
│       └── blackberry-office.png
├── .gitignore
├── .vercelignore
├── LICENSE
└── README.md
```

## Running Locally

There are no packages to install and no build step to run. You can open `index.html` directly, or start a quick local server if you want clean relative paths:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deployment

I host the site as a static project on Vercel at https://artifacts-project.vercel.app. A few historical photos still load from external archive links (like Wikimedia Commons and museum pages) so the repo stays lightweight, though that means those images depend on the original hosts staying online.

To redeploy manually from the root directory using the Vercel CLI:

```bash
vercel deploy --prod
```

## License

This project is released under the [MIT License](LICENSE).

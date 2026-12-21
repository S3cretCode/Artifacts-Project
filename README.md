# 400 Years of Canadian Technology

An interactive digital exhibition tracing Canadian history through five technological objects across four centuries, using the historical thinking framework of Continuity and Change. Built as a zero-dependency static HTML/CSS/JS site for an Interdisciplinary Studies project by Aayan Sikri.

## Live Site

Hosted on Vercel: https://artifacts-project.vercel.app

## Artifacts Covered

1. **Birchbark Canoe (1600s-1700s):** First Peoples and Nouvelle-France ("Where do I come from?")
2. **Steam Locomotive, "Toronto" Engine (1853):** British North America ("Where am I going?")
3. **Hydroelectric Generator Turbine (1906):** Becoming a Sovereign Nation ("Why am I here?")
4. **Canadarm / SRMS (1981):** Achievements and Challenges ("Who am I?")
5. **BlackBerry Smartphone, RIM 6210 (2003):** Defining Contemporary Canada ("Who am I?")

## Features and Controls

- **Keyboard Navigation:** Left/Right arrows, Up/Down arrows, or `Space` to step through slides. Press `F` to toggle fullscreen, and `Escape` to close the navigation overlay or dismiss an open fact card.
- **Fullscreen Toggle:** Circular button in the top-right corner next to the menu button for presenting directly in the browser.
- **Mobile & Touch Support:** Full-screen navigation menu overlay, horizontal/vertical swipe gestures, tap-anywhere to advance, and scrollable panels for smaller screens.
- **Interactive Gallery Reveals:** Clicking or advancing on a gallery slide splits the photo cards apart to show a short historical note.
- **Era Transitions:** Grandfather clock overlay animates when crossing between historical eras.
- **Bottom Navigation Bar:** Grouped dot indicators with hover tooltips for jumping directly to any slide.
- **Works Cited:** MLA 9 references with hanging indents and outbound source links.

## Project Structure

```text
.
├── index.html      # 17-slide exhibition markup, navigation logic, and ambient canvas
├── styles.css      # Dark-and-gold theme, responsive rules, and transition animations
├── images/         # Local exhibition artwork and artifact photos
├── LICENSE         # MIT License
├── README.md
├── .gitignore
└── .vercelignore
```

## Running Locally

No build step or package manager is required. Either open `index.html` directly in a browser or serve the folder locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deployment

This site is deployed as a static project on Vercel (`https://artifacts-project.vercel.app`). To redeploy manually from the repository root with the Vercel CLI:

```bash
vercel deploy --prod
```

## License

Released under the [MIT License](LICENSE).

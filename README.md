# Gabrielle Traina Portfolio

React + Vite + Tailwind CSS. Edit **`src/data.js`** to change any text, image, video, or link. Anything marked `PLACEHOLDER` needs your real content.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Customize
- **Email and TikTok:** `profile` in `src/data.js` (headshot, LinkedIn, and GitHub are already set).
- **Add creative work:** copy an item in the `media` array. Set `expId` (which experience it belongs to), `category` (Social Media, Video Production, Campaigns, Graphic Design), and `image` (a file in `public/`), `link`, or `youtube` (the video ID from the URL). It shows up in its experience section and the Creative Portfolio gallery.
- **YouTube videos (ISA Journal):** replace `YOUTUBE_ID_1/2/3` with real IDs. Thumbnails and click-to-play embeds appear automatically.
- **Case study:** fill in the `caseStudies` entry (problem, solution, contributions, outcomes, tools, screenshots, `demoUrl`).
- **Images:** compress to under ~300 KB (JPG/WebP) before adding to `public/`.
- **Colors and fonts:** `tailwind.config.js` and `index.html`.

## Publish on GitHub Pages
1. Create a GitHub repository (e.g. `portfolio`) and push this folder to the `main` branch.
2. In the repo, go to **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Push any change to `main`. The included workflow (`.github/workflows/deploy.yml`) builds and deploys.
4. Your site appears at `https://<username>.github.io/<repo>/` (or `https://<username>.github.io/` if the repo is named `<username>.github.io`).

The site uses relative asset paths and hash-based case study links, so it works at any Pages URL with no extra configuration.

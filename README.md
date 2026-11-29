# bayajitmohammed.com

Personal site.

One page with an introduction, three featured apps, and a contact section.
To replace an app, edit `src/data/apps.ts` and add its icon to `public/apps/`.
The list is typed to keep exactly three entries; no layout changes are needed.
Projects are shown one at a time with manual selection and keyboard navigation.
Each entry's `linkLabel` can be changed for projects outside Google Play.
Contact details live in `src/pages/index.astro`, and styles in `src/styles/global.css`.

```bash
npm install
npm run dev
```

The shared AdMob authorized-seller file for Roamglyph and Orbit QR is
`public/app-ads.txt`, published at `https://bayajitmohammed.com/app-ads.txt`.
Both apps use publisher account `pub-4308277810497625`; its entry appears once.
Use `https://bayajitmohammed.com` as the website in each app’s Google Play
store listing. Add seller entries here when introducing other ad networks.

Pushing to `main` deploys the site through GitHub Actions and GitHub Pages.

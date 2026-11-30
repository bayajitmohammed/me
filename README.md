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

## Google Analytics setup

Analytics is optional and disabled until a Measurement ID is provided at build time.
The integration loads only on `bayajitmohammed.com`, after the visitor allows
analytics. A compact bottom-left card asks first-time visitors for consent without
blocking the page. A footer control lets visitors reopen it and change their choice. Local development
and localhost previews do not send visits to Google.

1. Open [Google Analytics](https://analytics.google.com/) and sign in. Click
   **Start measuring** and name the account `Bayajit Mohammed`. Review the optional
   data-sharing settings.
2. Create a property named `bayajitmohammed.com`. Choose your reporting time zone
   and currency, complete the business details, and choose the objective for
   understanding web traffic (wording may vary). Accept Google's terms yourself.
3. Choose **Web** for the data stream. Select `https://`, enter
   `bayajitmohammed.com`, and name the stream `Personal website`. Leave
   **Enhanced measurement** enabled and click **Create stream**.
4. Copy the **Measurement ID**, starting with `G-`, from the stream details.
   You can return via **Admin → Data collection and modification → Data streams**.
   The code in this repo installs the Google tag; do not add a second snippet or
   Google Tag Manager installation.
5. In [this GitHub repository](https://github.com/bayajitmohammed/me), open
   **Settings → Secrets and variables → Actions → Variables → New repository variable**.
   Name it `PUBLIC_GA_MEASUREMENT_ID` and paste your `G-...` ID as its value.
   This ID is public configuration, not an account password or API secret.
6. Deploy these source changes by pushing them to `main`. Afterward, changes to
   the variable require another build: use **Actions → Deploy to GitHub Pages →
   Run workflow → main → Run workflow**.
7. Visit `https://bayajitmohammed.com`, choose **Allow analytics** in the footer,
   and open GA's **Realtime** report. Click a project link or the email link to
   check events. An ad blocker may block collection. Data collection can take up
   to 30 minutes to begin; standard reports take longer to populate.

For a local production build, copy `.env.example` to `.env` and set your ID;
localhost is still excluded from collection. An invalid nonempty ID fails the
build. An empty ID leaves the site working without analytics or its controls.

The tag sends the default `page_view` event once per page load. With consent,
Enhanced measurement can collect scrolls and outbound clicks. The site also
sends `project_click` (app store links) and `contact_click` (email or GitHub),
each with a `link_label` parameter. These measure clicks, not confirmed app
installs or sent emails. To break events down by label in reports, create an
event-scoped custom dimension for `link_label` in **Admin → Custom definitions**.
Visitors who decline or block analytics are absent from these reports.

See [Google's setup instructions](https://support.google.com/analytics/answer/9304153)
and [GitHub's repository variable instructions](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-variables).

## Search and AI visibility

The site ships static HTML, canonical URLs, social preview metadata, a sitemap,
and linked Person, WebSite, ProfilePage, and app structured data. App descriptions
are present in the HTML even before the project tabs initialize. Keep visible
content and structured data consistent when changing the site.

For Google search performance, also set up [Search Console](https://search.google.com/search-console/):
add a **Domain** property for `bayajitmohammed.com`, add Google's supplied TXT
record at your DNS provider, and verify ownership. Then submit
`https://bayajitmohammed.com/sitemap-index.xml` in **Sitemaps** and inspect the
homepage URL to request indexing. Search Console reports search impressions,
queries, and clicks; GA reports visits and behavior after landing on the site.

Google's [AI search guidance](https://developers.google.com/search/docs/appearance/ai-features)
uses the same crawlability, helpful content, and accurate structured-data
foundations as SEO. No special AI file is required, and inclusion in search or
AI answers is not guaranteed. Analytics may identify AI referrals when a service
passes a referrer, but it cannot count all AI citations or mentions.

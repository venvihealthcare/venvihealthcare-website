# Venvi Healthcare website

React + Vite static site, deployed on Netlify.

## Pages
`/` Home · `/about` About Us · `/vision` Vision & Our Pillars · `/products` Products & Services
(anchors: `#medical-tourism`, `#critical-care`, `#biosimilars`, `#oncology`, `#medical-devices`, `#hospital-supplies`)
· `/medical-tourism` · `/quality` Quality & Logistics · `/contact` Contact Us

All copy is in `src/pages/site/wide-room.tsx` (follows the consultant's content document).

## Run locally
    npm install
    npm run dev        # http://localhost:8080
    npm run build      # output in dist/

## Netlify
- `netlify.toml` sets build `npm run build`, publish `dist`, and the SPA rewrite so reloads / deep links work.
- Enquiry form = Netlify Forms, form name **enquiry**. Netlify detects it from `public/__forms.html`;
  keep that file's field names in sync with `src/components/contact-details/contact-details-form.tsx`.
- Enable: Netlify → Project → Forms → Enable form detection, then redeploy.
- Email notifications: Project configuration → Notifications → Emails and webhooks → Form submission notifications.

## Adding a page
Add an entry under `pages` in `wide-room.tsx`, a header link, and a line in `public/sitemap.xml`.

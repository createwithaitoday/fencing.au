# Fencing.au

National Colorbond fencing, gates and fence extensions website for Sydney, Melbourne and Brisbane.

This repository is not connected to the fencing.au domain yet.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm start
```

## Environment

Copy `.env.example` to `.env.local` and add credentials when they are available.

- `SMTP_*` and `LEAD_NOTIFY_TO` enable notification and acknowledgement emails.
- `FENCINGOS_API_URL` and `FENCINGOS_API_KEY` enable the FencingOS handoff. No FencingOS endpoint was present in this repository, so the integration stays disabled until those values are supplied.
- `ADMIN_PASSWORD` protects `/admin/?key=...`.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GTM_ID` and `NEXT_PUBLIC_GOOGLE_ADS_ID` enable tracking.

## Content rules

- Do not add Sydney street addresses to titles.
- Do not publish licence numbers, invented reviews, offices or installed prices.
- Photography is sourced from colorbondfencing.au.

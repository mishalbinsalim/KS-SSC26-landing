# কৃতি শিক্ষার্থী সংবর্ধনা — Landing + Registration

TanStack Start + React + Tailwind CSS landing page with SSC 26 registration.

## Setup

```sh
npm install
cp .env.example .env
# Add GOOGLE_SHEETS_WEBHOOK_URL (see scripts/google-sheets-webhook.gs)
npm run dev
```

Open http://localhost:8080

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint |

## Registration → Google Sheet

1. Open your Google Sheet → **Extensions → Apps Script**
2. Paste `scripts/google-sheets-webhook.gs`
3. Deploy as **Web app** (Execute as: Me, Who has access: Anyone)
4. Put the Web App URL in `.env`:

```env
GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
```

## Deploy

Nitro auto-selects the host preset. For **Vercel**, `vercel.json` sets the framework to TanStack Start — do not set Output Directory to `dist`.

```sh
npm run build
# Local Node preview still works via: npx vite preview
```

Add `GOOGLE_SHEETS_WEBHOOK_URL` in the Vercel project **Environment Variables**.

# Financial Dashboard (Next.js 14 + Tailwind + Recharts)

A complete scaffold for the assignment: dashboard UI, mock APIs, charts, PDF export, dark mode, and Capacitor config for Android/iOS packaging.

## Quick Start

```bash
pnpm i   # or npm i / yarn
pnpm dev # http://localhost:3000
```

## Features
- App Router (Next.js 14)
- Tailwind CSS
- Top nav, AUM & SIP cards, stat cards
- Time-range filter bar (3d, 7d, 10d, 30d) that triggers refetch
- Clients bubble chart, SIP Business (bar+line), Monthly MIS (multi-line) via **Recharts**
- PDF download button (captures dashboard DOM with same design) via **html2canvas + jsPDF**
- Dark mode toggle (persists)
- Simple loading skeletons for charts
- Mock data from API routes in `/app/api/*`

## Export PDF
Click **Download PDF** on the dashboard. It renders the main dashboard section to a landscape A4 PDF.

## Android/iOS (Capacitor)
This project includes `capacitor.config.ts`. To package:
```bash
# build Next.js to static output
npm run build && npx next export

# init Capacitor (only first time)
npx cap init FinDash com.example.findash --web-dir=out

# sync and open platforms
npm run cap:sync
npm run cap:android
npm run cap:ios
```
> Tip: Serve local APIs or point to production endpoints. For local dev, consider `server.url` in `capacitor.config.ts` for live reload.

## Project Structure
```
app/
  page.tsx              # Dashboard page
  layout.tsx            # Root layout with Navbar
  api/                  # Mock endpoints
components/
  *.tsx                 # UI components, charts, toggle, etc.
public/
styles/
  globals.css
```

## Notes
- Replace mock API logic with your real endpoints as needed.
- Adjust charts/data keys in components if your API shape changes.
- The design aims to be clean and responsive; tweak Tailwind classes for pixel perfection.

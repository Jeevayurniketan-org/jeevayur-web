# Jeevayurniketan Web (Frontend)

Modern React + TypeScript web application for **Jeevayurniketan Ayurveda & Psychotherapy**, featuring a public clinic website and an authenticated Doctor Portal.

## Tech Stack

- **Framework & Build:** React 19, TypeScript, Vite 8
- **Routing & State:** `react-router-dom` v7, `@tanstack/react-query` v5 (cached queries with 5-minute `staleTime` & server-side pagination)
- **Forms & Validation:** `react-hook-form`, `@hookform/resolvers`, `zod`
- **UI & Animation:** `framer-motion`, `lenis`, `lucide-react`, `@theme-toggles/react`, `react-easy-crop`
- **Offline & Asset Caching:** Production Service Worker (`public/sw.js` registered via `src/shared/lib/registerServiceWorker.ts`)

## Key Features

### Public Website
- **Home:** Editorial hero section with direct booking navigation, clinical services overview, healing journey, and practitioner spotlight.
- **Treatments & Yoga:** Clinical gallery views, weekly yoga schedule with day/format filtering, and responsive skeleton loading.
- **Team & About:** Practitioner profiles and clinic overview.
- **Consultation Booking (`/contact`):** Validated appointment booking form (Ayurveda & Yoga) with confirmation modal and Malayalam default preferred language.

### Doctor Portal (`/doctor`)
- **Dashboard:** Clinic metrics, active sessions, and quick navigation.
- **Appointments & Requests:** View, accept/complete, and inspect patient consultation requests.
- **Patient Records:** Searchable, filterable, paginated patient table with responsive modal details and status updates.
- **Yoga Schedule & Gallery Management:** Create, edit, crop/upload, and delete yoga sessions and gallery items.
- **Settings & Sessions:** Profile management, active login sessions, and social links configuration.

## Project Structure

```text
public/
├── sw.js               # Production service worker (network-first HTML, cached Vite assets)
└── site.webmanifest    # Web app manifest
src/
├── app/                # App root, React Query setup, routes (AppRoutes, lazy pages, guards)
├── assets/             # Local images, logos, icons
├── features/           # Feature modules (about, auth, contact, doctor, gallery, home, patients, requests, services, team, yoga)
└── shared/             # Shared UI components, layouts (PublicLayout, DoctorLayout, Navbar, Footer), API client, hooks
```

## Scripts

```bash
npm install      # Install dependencies
npm run dev      # Start Vite dev server on port 5170
npm run build    # Type-check (tsc -b) and build production bundle to dist/
npm run preview  # Preview production build locally
npm run lint     # Run ESLint
```

## Environment Variables

Create `.env` in `jeevayur-web/`:

```env
VITE_API_BASE_URL=http://localhost:7000
VITE_CLINIC_EMAIL=fahadmbasheer@gmail.com
VITE_CLINIC_PHONE="+91 73567 02775"
```

For production (e.g., Vercel), set `VITE_API_BASE_URL` to your deployed backend URL (such as `https://jeevayur-backend.onrender.com` or your VPS API domain).

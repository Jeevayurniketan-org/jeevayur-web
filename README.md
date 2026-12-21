# Jeevayurniketan Web Application

Production frontend web platform for **Jeevayurniketan Ayurveda & Psychotherapy**, built with React, TypeScript, and Vite. It provides both the public clinic website and a role-protected Doctor Portal for managing patients, consultations, yoga schedules, and media galleries.

---

## Architecture & Tech Stack

- **Framework & Build:** React 19, TypeScript, Vite 8
- **Routing & Data Caching:** `react-router-dom` v7, `@tanstack/react-query` v5 (query caching & server-side pagination)
- **Forms & Validation:** `react-hook-form`, `@hookform/resolvers`, `zod`
- **UI & Motion:** `framer-motion`, `lenis`, `lucide-react`, `@theme-toggles/react`, `react-easy-crop`
- **PWA & Asset Caching:** Production Service Worker (`public/sw.js`, registered via `src/shared/lib/registerServiceWorker.ts`)

---

## Platform Capabilities

### Public Website
- **Home & Clinical Overview:** Clinic introduction, core Ayurvedic clinical services, healing journey, and practitioner spotlight.
- **Treatments & Yoga:** Treatment gallery, weekly yoga timetable with day/format filters, and responsive loading states.
- **Team & About:** Practitioner profiles and clinical philosophy.
- **Online Appointment Booking (`/contact`):** Validated consultation booking flow for Ayurveda and Yoga with confirmation summary.

### Doctor Portal (`/doctor`)
- **Dashboard:** Clinic statistics, active login sessions, and quick actions.
- **Consultation Requests:** Review incoming booking requests and update approval/completion status.
- **Patient Records:** Searchable, filterable, paginated patient directory with detail modal and status management.
- **Yoga Schedule & Gallery:** Create, edit, crop/upload images, and manage yoga sessions and gallery items.
- **Settings:** Profile management, active session revocation, and clinic social links.

---

## Repository Structure

```text
├── public/
│   ├── sw.js                 # Production service worker (network-first HTML, cached hashed assets)
│   └── site.webmanifest      # Web application manifest
└── src/
    ├── app/                  # Application root, QueryClient provider, routes & auth guards
    ├── assets/               # Static imagery, brand logos, and icons
    ├── features/             # Domain modules (about, auth, contact, doctor, gallery, home, patients, requests, services, team, yoga)
    └── shared/               # Reusable UI components, layouts (PublicLayout, DoctorLayout, Navbar, Footer), API client, hooks
```

---

## Prerequisites

- **Node.js** v20 or later & **npm**
- Running instance of `jeevayur-backend`

---

## Installation & Build

```bash
npm install
npm run build
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run build` | Type-checks (`tsc -b`) and builds the production bundle into `dist/` |
| `npm run preview` | Serves the production `dist/` bundle locally |
| `npm run lint` | Runs ESLint across the codebase |
| `npm run dev` | Starts the local development server on port `5170` |

---

## Environment Configuration

Configure environment variables in `.env` (local) or in your hosting provider's project settings (e.g., Vercel):

```env
VITE_API_BASE_URL=<backend-api-url>
VITE_CLINIC_EMAIL=<clinic-contact-email>
VITE_CLINIC_PHONE="<clinic-contact-phone>"
```

---

## Production Deployment

1. Set `VITE_API_BASE_URL`, `VITE_CLINIC_EMAIL`, and `VITE_CLINIC_PHONE` in your hosting platform (such as Vercel).
2. Build command: `npm run build`
3. Output directory: `dist`
4. Ensure `vercel.json` SPA rewrites are active so client-side routes resolve to `index.html`.

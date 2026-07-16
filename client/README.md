# DineReserve — Frontend

A production-styled React + Tailwind frontend for the DineReserve restaurant reservation backend.
Built with Vite, React Router, Framer Motion, Recharts, and Axios. No backend code was touched —
this is a drop-in UI layer that talks to your existing Express/Mongo API over `/api`.

## Design direction

Ink-navy and warm-ember palette, `Fraunces` serif for display type paired with `Inter` for UI —
evoking a maître d's reservation book rather than a generic food-delivery app. The signature
element is the **ticket stub**: reservation cards and the QR pass are styled like a torn paper
ticket with a perforated edge, tying the booking flow together visually.

## Getting started

```bash
npm install
cp .env.example .env      # point VITE_API_URL at your backend if not proxying
npm run dev                # starts on http://localhost:5173
```

By default, `vite.config.js` proxies `/api/*` requests to `http://localhost:5000` (your Express
server). If your backend runs elsewhere, either change the proxy target or set `VITE_API_URL` to
the full backend URL (e.g. `http://localhost:5000/api`) and make sure `CLIENT_URL` in your
backend's `.env` matches this app's origin for CORS + cookies to work.

Build for production:

```bash
npm run build
npm run preview
```

## Folder structure

```
src/
  api/            One file per backend resource (auth, restaurant, reservation, ...).
                  axios.js holds the shared instance: attaches the Bearer token,
                  silently refreshes on 401 via the httpOnly cookie, and normalizes
                  a couple of inconsistent response shapes from the backend.
  context/        AuthContext — current user, login/register/logout, profile update.
  hooks/          useAuth, useDebounce.
  components/
    common/       Design-system primitives: Button, FormFields, Modal, Badge,
                  StarRating, Skeletons, EmptyState, Avatar, Spinner.
    layout/       Navbar, Footer, AppLayout, AdminLayout, route guards.
    restaurant/   RestaurantCard, RestaurantFilters, RestaurantFormModal.
    reservation/  ReservationCard (ticket stub), QRTicket, BookingForm.
    notification/ NotificationDropdown (polls every 45s).
    dashboard/    StatCard, ChartCard (wraps Recharts).
  pages/          One file per route — Home, Login, Register, Restaurants,
                  RestaurantDetail, MyReservations, Favorites, Profile,
                  CustomerDashboard, NotFound.
  pages/admin/    AdminDashboard (analytics + charts), AdminRestaurants (CRUD +
                  image upload), AdminRestaurantManage (tables + menu CRUD for one
                  restaurant), AdminReservations (all bookings + check-in).
  utils/          format.js (dates/times/relative time), constants.js.
```

## Notes on the backend contract

- Auth uses a short-lived Bearer access token (kept in `localStorage`) plus a long-lived
  httpOnly refresh cookie. `src/api/axios.js` automatically retries a request once after
  refreshing an expired access token.
- Reservation QR codes come back from `/reservations/:id/qr` as a base64 PNG data URL and are
  rendered directly in an `<img>` inside `QRTicket`.
- Table allocation is handled entirely server-side (`createReservation` just sends date, time,
  guest count, and special request); the UI doesn't need to know which tables are free.
- Admin-only screens (`/admin/*`) are protected by `AdminRoute`, which checks `user.role`.

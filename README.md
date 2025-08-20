# Liquide Assessment

A Vite + React app implementing phone number login with OTP, protected routes, a shared navbar layout, and simple Dashboard/Profile pages.

## Setup Instructions

### Prerequisites

- Node.js 18+ (recommended)
- npm 9+

### 1) Install dependencies

```bash
npm install
```

### 2) Environment variables

Create a `.env` file in the project root with your API base URL (used via a Vite proxy or direct calls if you prefer):

```env
VITE_BASE_URL=https://your-api-domain.com
```

Notes:

- In Vite, only variables prefixed with `VITE_` are exposed to the client.
- After changing `.env`, restart the dev server.

### 3) (Optional) Configure Vite proxy for local APIs

If your backend runs locally (e.g., `http://localhost:8000`) and your frontend calls `/api/...`, set up a proxy in `vite.config.js`:

```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:8000",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
```

Then restart the dev server.

### 4) Start the dev server

```bash
npm run dev
```

Open the URL shown in your terminal (typically `http://localhost:5173`).

### 5) Build and preview (optional)

```bash
npm run build
npm run preview
```

## Features Implemented

- Phone number login (10-digit validation) in `src/components/Login.jsx`

  - Step 1: Send OTP via POST `/api/send-otp` with `{ mobile: "<phone>" }`
  - Step 2: Verify OTP via POST `/api/verify-otp` with `{ mobile: "<phone>", otp: "<otp>" }`
  - On success, stores `authToken`, `isAuthenticated`, and `userPhone` in `localStorage`
  - Only authenticates if a token is present

- Protected routes using React Router in `src/App.jsx`

  - Redirects unauthenticated users to `/`
  - Reads authentication from `localStorage` on render

- Shared Navbar layout in `src/components/AppLayout.jsx`

  - `Nav` is always shown on top for authenticated pages
  - Links to Dashboard and Profile via `NavLink`
  - Logout clears `localStorage` and returns to `/`

- Pages

  - `Dashboard` (`/dashboard`): sample page scaffold
  - `Profile` (`/profile`): displays stored phone and token presence

- Styling
  - All styles consolidated into `src/App.css`
  - Navbar is sticky at the top

## API Contracts (Assumptions)

- Send OTP

  - Endpoint: `POST /api/send-otp`
  - Body: `{ "mobile": "<10-digit-number>" }`
  - Expected: 2xx response on success

- Verify OTP
  - Endpoint: `POST /api/verify-otp`
  - Body: `{ "mobile": "<10-digit-number>", "otp": "<otp>" }`
  - Success Response: A token is returned in one of the following fields (first match wins):
    - `data.data[0].accessToken` (preferred shape)
    - `data.accessToken`
    - `data.token`

Example success payload the app supports:

```json
{
  "status": "success",
  "code": 200,
  "data": [{ "accessToken": "<JWT_TOKEN>" }]
}
```

## Storage Keys

- `authToken`: JWT or access token used for authenticated requests
- `isAuthenticated`: string `"true"` when authenticated (kept for compatibility)
- `userPhone`: phone number used during login

## Project Structure (key files)

```
Liquide_assessment/
├─ index.html
├─ vite.config.js
├─ .gitignore
├─ src/
│  ├─ App.jsx                 # Router setup and protected routes
│  ├─ App.css                 # Consolidated styles
│  ├─ main.jsx                # App entry
│  ├─ components/
│  │  ├─ AppLayout.jsx       # Shared layout that renders Nav + Outlet
│  │  ├─ Nav.jsx             # Navbar with links + logout
│  │  ├─ Login.jsx           # Phone + OTP flow
│  │  ├─ Dashboard.jsx       # Dashboard page
│  │  └─ Profile.jsx         # Profile page
│  └─ index.css              # Base resets
└─ README.md
```

## Troubleshooting

- Blank screen / router errors

  - Ensure `react-router-dom` is installed: `npm install react-router-dom`
  - Restart the dev server after installation

- Env variable not updating

  - Ensure the key is prefixed with `VITE_` (e.g., `VITE_BASE_URL`)
  - `.env` must be at project root
  - Restart the dev server after changing `.env`

- API requests failing in development
  - Configure the Vite proxy to forward `/api` to your backend
  - Check the browser Network tab for the actual request URL and status

## Assumptions Made

- OTP backend provides endpoints at `/api/send-otp` and `/api/verify-otp`
- Successful verification returns a token at `data.data[0].accessToken` (or `data.accessToken` / `data.token`)
- Using `localStorage` for a simple demo; for production, consider secure cookies/session and token refresh flows
- UI/UX is intentionally minimal and focused on the authentication flow

## Security Notes

- Do not store highly sensitive data in `localStorage` for production apps
- Prefer HTTPS for all API calls
- Consider adding token refresh and logout on token expiration

## License

This project is provided as-is for assessment purposes.

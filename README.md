# Sulop WaterConnect HTML Mirror

This is a standalone browser-only mirror of the Sulop WaterConnect Laravel interface. It uses HTML, CSS, and vanilla JavaScript; it does not call Laravel, read the Laravel database, or require npm packages.

## Open the mirror

1. Open `index.html` in a recent browser, or serve this folder from a local static web server. The index page is the Super Admin demo login.
2. If the browser restricts LocalStorage for `file://` pages, open PowerShell in `HTML_MIRROR` and run either:

   ```powershell
   python -m http.server 8000
   ```

   or, if PHP is installed:

   ```powershell
   php -S 127.0.0.1:8000
   ```

3. Visit `http://localhost:8000/` and sign in with the sample credentials below.

After signing in, use the sidebar on desktop or the menu button on smaller screens to open other sections.

## Demo login

- Email: `admin@sulopwater.gov.ph`
- Password: `SulopDemo2026!`
- The login lasts for the current browser tab session. Choose **Log out** from the profile menu to end it.
- This is a practice-only client-side check. The credentials are visible in the static JavaScript and can be bypassed; it does not provide real authentication, authorization, or data security. Do not reuse this password or treat this mirror as a secure application.

## Included pages

- Dashboard (`dashboard.html`; sign-in page: `index.html`)
- Consumer Verification, Consumers, Household Map, Water Accounts, Meters
- Bills, Rates, Payments, Payment Verification, Payment History, Receipts
- Service Requests, Notifications, Announcements, Reports & AI Insights
- User Management, Trash, Audit Logs, Profile & Settings

The familiar Laravel dashboard groupings, color palette, page cards, table patterns, seals, and navigation are represented. Core mirror workflows include consumer/staff record creation and editing, search and status filters, account activation, soft-delete and restore, demo payment review, notifications, report filtering/export/printing, and profile preferences.

## Local sample data and simulations

- `assets/js/storage.js` initializes clearly fictional demonstration records in `LocalStorage`, namespaced under `sulopWaterConnectMirror.v1`. Changes persist in the current browser profile and are not shared across browsers or devices.
- Use **Profile & Settings → Reset sample data** to restore the starter dataset for this browser.
- Staff/user records are display-only and do not create login accounts. The demo login uses one fixed Super Admin sample credential in local JavaScript; it is separate from the staff records and from Laravel authentication.
- The GCash-labeled option is a UI simulation only. It does not open a wallet, send a payment request, or confirm a transfer. A pending sample transaction changes a sample bill only when manually marked verified in the demo; that action is not evidence that funds were received.
- Proof-of-payment selection displays a temporary image preview and saves only the filename. No file is uploaded.
- The map displays OpenStreetMap tiles (internet access required) and markers only for consumer coordinates explicitly entered in the local record. Starter sample consumers intentionally have no GPS coordinates, so the map starts without household markers. Map tiles include OpenStreetMap attribution.
- Household QR generation and protected token scanning are not simulated: those rely on server-issued references in the Laravel application, and the mirror does not create valid QR codes or expose household records through public tokens.
- Meters, water rates, service requests, and announcements depend on Laravel data/workflows not included in this standalone sample and are presented as empty/read-only states where no local sample data exists.
- No live Laravel records are imported. The example identities and amounts are for demonstration and must not be used as official utility or financial records.

## Project structure

```text
HTML_MIRROR/
├── index.html       # Super Admin demo login
├── dashboard.html
├── README.md
├── assets/
│   ├── css/      # layout, components, responsive rules
│   ├── js/       # browser storage, demo login, rendering, navigation, dashboard logic
│   └── images/   # copied Sulop WaterConnect and partner seals
└── pages/        # standalone feature pages
```

The mirror runs without a build step or external JavaScript dependency. It is an independent frontend demonstration, not a production replacement for the authenticated Laravel application.

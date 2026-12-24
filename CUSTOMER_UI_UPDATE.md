# Customer portal UI refresh — v4

This version is based on Smart_Hostel_Management_Auth_UI_v3(1).zip.
The landing pages, sign-in/registration, management dashboard, backend, database schemas, and dependency manifests are unchanged.

## Customer screens
- Dashboard: dark navy workspace, consistent navigation, locally bundled silent 12-second hostel photo-motion video with pause/play, image-led quick actions, and real account summary using existing APIs.
- Hostels: responsive photo cards, search, room availability, booking form with all existing student fields, both existing booking options.
- My Bookings: responsive cards, complete details and extension dialogs.
- Fee Tracking: summary, payment history, receipt dialog, real CSV export of displayed records, and refresh following the existing payment-status update.
- Profile: photo cover, all existing profile fields and emergency contacts, editable fields, save/cancel, and optional local avatar (only in this browser; no server upload). The existing profile API is unchanged; name and date fields are normalized in the frontend.
- Accessible text labels, keyboard dialogs, reduced-motion preference, mobile navigation, and API loading/error/empty states.

## Notes
The project does not contain an online payment gateway. Confirm & Pay and fee payment actions use the existing status-recording APIs only. The portal explicitly communicates this.
The dashboard counts and fee totals are not simulated; unavailable information is marked as unavailable.
Hostel photos from the database are used when possible. The stock image fallback is clearly labelled illustrative. The three bundled photos and video attribution are in public/customer-media/ATTRIBUTION.txt.
No ML models were added in this update.

## Run locally
Extract the h1 directory, copy your existing private backend .env into h1/hostel-backend (do not share it), and use your existing MongoDB connection. From h1:
```
npm install
npm start
```
In a second terminal, from h1/hostel-backend:
```
npm install
npm start
```
The inherited .npmrc enables legacy-peer-deps for the existing Facebook login package. node_modules and generated build are not included.

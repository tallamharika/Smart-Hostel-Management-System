# HostelIQ — Authentication UI update (v3)

This version is based on the supplied Public UI v2 ZIP.

## Changes
- /login and /register now use an edge-to-edge split-screen layout, navy/blue theme, responsive mobile stacking, focus styling and subtle motion with reduced-motion support.
- Two new externally sourced architectural 3D artwork assets are installed locally in public/auth-media. See ATTRIBUTION.txt for creators and source links. No image service is required at runtime.
- Existing customer/management role selectors, original login and registration fields, optional management photo upload, backend endpoints and account role values are retained.
- Password visibility, inline validation/response feedback and pending submit states improve usability. Registration still redirects to login and now shows success feedback there, selecting the registered role.
- Corrected a frontend edge case: management registration sends the entered hostel name rather than a previously entered customer full name. No backend changes.
- Removed the redundant legacy navbar/form wrapper only on the auth routes. All public landing pages, profile and dashboard component code remain unchanged.
- The .npmrc from the supplied version remains intact.

## Run on Windows
Extract to a new folder; do not overwrite the working copy. Copy your existing private backend .env into h1/hostel-backend. Run npm install in h1 (and hostel-backend if needed), then npm start in each folder from separate terminals. Visit http://localhost:3000/login and http://localhost:3000/register.

The ZIP contains source and lockfiles but excludes node_modules, Git history, build output and private .env files.

## Validation
The React production build has been checked. Browser-level tests verified both account types, required fields, password visibility, password mismatch handling, login request payload and error feedback, customer registration JSON, management registration multipart data including a test upload, registration-to-login role selection, and navigation back to Home. API calls used simulated responses and test-only data, not the live database. Test the real backend with your configuration after extraction.

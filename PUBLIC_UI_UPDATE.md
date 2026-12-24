# HostelIQ public UI update

## What changed
- Independent React Router pages: Home (/), Features (/features), Smart Insights (/smart-insights), About (/about).
- Dark navy, blue and cyan public theme, responsive navigation, and a locally hosted 12-second motion montage of existing hostel photographs. No external video service is required.
- Public Pricing and Contact navigation removed. Their existing pages remain accessible from the management dashboard for a logged-in management user; the dashboard source was not changed.
- Smart Insights clearly describes planned research modules. No trained ML model or live prediction is included in this update.
- Existing frontend dependencies, backend and dashboard source are preserved. The project-root .npmrc sets legacy-peer-deps=true for the existing react-facebook-login/React peer conflict.

## Run on Windows
1. Extract into a new directory, then open the h1 folder in VS Code. Do not overwrite an existing working copy or delete your existing backend .env.
2. Copy your previously configured private .env into the new h1/hostel-backend folder (or configure it following .env.example). Do not share credentials.
3. From h1, run npm install. If needed, run npm install --legacy-peer-deps.
4. In the first terminal: cd hostel-backend, npm install, then npm start.
5. In another terminal, from h1, run npm start.
6. Open http://localhost:3000.

The project ZIP contains source and lockfiles but not node_modules, .git, build artifacts or private environment credentials.

## Verification
React production build compiled successfully. DOM-level checks verified the four public routes, active links, mobile menu toggle/close behavior, and the login link. The video file was verified as a 12-second H.264 MP4; browser visual playback and database integration still need testing on your computer.

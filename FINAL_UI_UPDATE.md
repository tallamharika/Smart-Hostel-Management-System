# HostelIQ — Final website UI edition (v5)

Based on the supplied Smart_Hostel_Management_Customer_UI_v4(1).zip.

## What changed
The management portal now uses the same black/navy/blue visual system as the existing customer portal. It contains a new overview with real room, resident and employee counts, a current room-occupancy chart, image-based navigation, and quick actions. All 11 management sections were redesigned (rooms; student registration, edit/delete, fees, resident/former resident directories; employee registration, edit/delete, payment, working/former employee directories). Tables support searching, pagination, and appropriate detail dialogs. Form fields, API paths, and backend data models are preserved. Loading, empty and error states are included. Deletion and payment-record actions have confirmation dialogs; feedback uses color-coded custom dialogs. The customer portal's existing dialogs share the enhanced styling and now have a logout confirmation.

Management account information is read-only, fetched from the existing user endpoint. Management logout clears token, role, and user ID. Authenticated route refresh restores existing local-session state before rendering. The previous placeholder pricing/contact routes redirect to the relevant home/dashboard instead of showing fictional prices/contact information. Public landing, features, smart insights, about, sign-in and registration designs are retained.

The website shows current occupancy and actual API results, not trained ML predictions. No new complaint classification or vacancy prediction model, payment gateway, or database feature was added. Payment buttons only record status in the existing system.

## Run
1. Extract this ZIP; open the h1 folder.
2. Restore your own existing private .env file in h1/hostel-backend (and any frontend .env if you use one). Keep database credentials private.
3. Backend terminal:
   cd hostel-backend
   npm install
   npm start
4. Frontend terminal, from h1:
   npm install
   npm start
5. Open http://localhost:3000.

The inherited .npmrc keeps npm's legacy peer dependency option enabled for the old Facebook login package. Dependencies, generated build directory and private environment files are not included. Existing bundled stock photography and motion video are local project assets; attribution is in public/customer-media/ATTRIBUTION.txt and earlier UI update documents.

## Verification
The React production build compiled successfully. Browser testing uses mock API records, not your live MongoDB database. The original backend files and dependency manifests were kept unchanged.

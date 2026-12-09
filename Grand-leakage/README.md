# Grand-Leakage -- News Portal

Grand-Leakage is a responsive, web-based news portal built with HTML5, CSS3, ES Modules, and Firebase. It supports public news reading, role-based **User** and **Publisher** accounts with **Aadhar ID proof** verification stored as Base64 in Cloud Firestore, an **Admin Console** for publisher approval/rejection and news moderation, and client-side encrypted Firebase API key configuration.

## Features

- **News Feed & Categories:** Loads published articles from Firebase Realtime Database (`news` node) with category filtering (`Politics`, `Sports`, `Technology`, `Business`, `Entertainment`, `Health`, `Science`, `World`, `Local`, `Other`) and pagination (6 articles per page).
- **Article Reader (`news-article.html`):** Dedicated editorial reading view with reading-time estimate, author attribution, and share-link support.
- **User & Publisher Registration (`index.html`):**
  - **User (Reader):** Standard email/password account for reading and browsing news.
  - **Publisher:** Requires uploading an **Aadhar ID Proof** image (compressed via HTML5 Canvas and stored as Base64 in Cloud Firestore `users/{uid}` with `status: 'pending'`).
  - **Terms & Privacy Acceptance:** Account creation requires checking the Terms & Conditions and Privacy Policy acceptance checkbox.
- **Approval-Gated Publishing (`upload.html`):**
  - Unapproved or rejected publishers and standard users can still log in to browse news, but publishing is restricted to **Admin-approved Publishers** (and the Admin).
  - Rejected publishers are shown the Admin's rejection reason.
- **Admin Console (`admin.html`):**
  - Accessible via the **Admin Login** button in the footer.
  - Restricted to Admin UID `AwryoXM7KuQ7HXBuTmYtRFt3Rtt1`.
  - **Publisher Verification:** Filterable queue (`Pending`, `Approved`, `Rejected`, `All`), Base64 Aadhar ID proof lightbox inspection, **Approve** action, and **Reject** action with a required rejection reason saved to Firestore.
  - **News Moderation:** View and permanently **Delete** published news articles from Firebase Realtime Database.
- **Encrypted API Key (`firebase-config.js`):** Firebase API key is encrypted with PBKDF2 (SHA-256) + AES-256-GCM and decrypted at runtime using the Web Crypto API.
- **Responsive Design (`style.css`):** Optimized for both desktop and Android mobile viewports.

## Technology Stack

- HTML5, CSS3, JavaScript (ES Modules)
- Web Crypto API (`PBKDF2` + `AES-GCM`)
- Firebase JavaScript SDK 10.7.1:
  - Firebase Authentication (Email/Password)
  - Firebase Realtime Database (`news` articles)
  - Cloud Firestore (`users` profiles, roles, approval status, rejection reasons, and Base64 Aadhar ID proofs)
  - Firebase Analytics
- Ionicons 7.1.0

## Project Pages & Files

| File / Path | Purpose |
| :--- | :--- |
| `index.html` | Main news feed, category filter, pagination, User/Publisher login & registration modal |
| `upload.html` | Approval-gated Publisher CMS for creating and publishing news articles |
| `admin.html` | Admin dashboard for Aadhar verification, publisher approval/rejection, and news deletion |
| `news-article.html` | Full article reader page (`?title=...`) |
| `terms.html` | Terms & Conditions and Privacy Policy for both Users and Publishers |
| `firebase-config.js` | Encrypted Firebase configuration loader & `ADMIN_UID` constant |
| `style.css` | Responsive design system and UI styles |
| `login1.js` | Login/Register modal open, close, and view-switch handlers |
| `images/back9.jpg` | Fallback cover image when an article image is missing or fails to load |

## Firebase Setup & Security Rules

1. Create or open your project in [Firebase Console](https://console.firebase.google.com/).
2. Enable **Email/Password** in **Firebase Authentication**.
3. Enable **Realtime Database** and **Cloud Firestore**.
4. Configure **Firestore Security Rules** so users can create/read their own profile and only Admin UID `AwryoXM7KuQ7HXBuTmYtRFt3Rtt1` can read all profiles and approve/reject publishers:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow create: if request.auth != null && request.auth.uid == userId;
      allow read: if request.auth != null && (request.auth.uid == userId || request.auth.uid == 'AwryoXM7KuQ7HXBuTmYtRFt3Rtt1');
      allow update, delete: if request.auth != null && request.auth.uid == 'AwryoXM7KuQ7HXBuTmYtRFt3Rtt1';
    }
  }
}
```

5. Configure **Realtime Database Rules** for `news`:

```json
{
  "rules": {
    "news": {
      ".read": true,
      "$title": {
        ".write": "auth != null",
        ".validate": "newData.hasChildren(['Title', 'Subject', 'Content', 'Datetime'])"
      }
    }
  }
}
```

## Run Locally

Because the site uses ES modules (`import` / `export`), serve it over HTTP rather than opening files via `file://`:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Contact & Support

- **Email:** [amv.support123@gmail.com](mailto:amv.support123@gmail.com)
- **Instagram:** [@hack_tech_tamil](https://www.instagram.com/hack_tech_tamil/)

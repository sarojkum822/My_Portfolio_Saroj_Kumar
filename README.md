# Saroj Kumar - Portfolio Website

A modern, fast, and visually stunning portfolio website built with React, Vite, and Tailwind CSS.

## Features

- ⚡ **Fast Performance** - Built with Vite for lightning-fast builds and optimized bundle sizes
- 🎨 **Modern Design** - Unique glassmorphism design that stands out in the tech crowd
- 📱 **Fully Responsive** - Works seamlessly on all devices
- 💼 **Instant Hiring CTA** - Opens your default email client with pre-filled details
- ♻️ **Smart Code-Splitting** - Lazy-loads non-critical sections to improve initial load
- 🔔 **Owner Push Alerts** - Optional Web Push notifications when someone visits
- 🎭 **Smooth Animations** - Framer Motion animations for a polished user experience
- 🚀 **SEO Optimized** - Proper meta tags and semantic HTML

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Email CTA** - Direct `mailto` workflow for collaboration requests

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd "Study Timer"
```

2. Copy the environment template and add your Firebase keys:
```bash
cp .env.example .env
# update the values inside .env with your Firebase project details
```

3. Install dependencies:
```bash
npm install
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## Firebase Integration

This project ships with Firebase Analytics and Firestore.

1. [Create a Firebase project](https://console.firebase.google.com/)
2. Enable Firestore Database in production or test mode
3. Copy the SDK credentials into your `.env` file:
   ```
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   VITE_FIREBASE_MEASUREMENT_ID=...
   ```
5. Redeploy / restart `npm run dev`

### What's Included
- **Firestore storage:** Visitor telemetry (and any custom logs you add) is persisted to Firestore for later review.
- **Visitor Tracking:** Every visit is logged to Firestore with browser metadata. Optionally receive push notifications via webhook or Web Push.
- **Analytics:** Automatically initialized in supported browsers to track engagement.

## Configuration

### Visitor Tracking & Notifications

Every visitor is tracked in Firestore (`visitorLogs`). You can react in two ways:

**A. Webhooks (Zapier/Make/Slack/etc.)**
1. Set up a webhook endpoint
2. Add the URL to `.env`:
   ```
   VITE_VISITOR_WEBHOOK_URL=https://your-webhook-url.com/notify
   ```

**B. Web Push (direct alerts to your browser/phone)**
1. Generate a Web Push (VAPID) key pair  
   - Public key → `.env` as `VITE_PUSH_PUBLIC_KEY=...`  
   - Private key → store securely (never commit)
2. Configure & deploy the provided Cloud Function:
   ```bash
   cd functions && npm install && cd ..
   firebase functions:config:set push.public_key="YOUR_PUBLIC_KEY" push.private_key="YOUR_PRIVATE_KEY"
   firebase deploy --only functions
   ```
3. Visit the deployed site yourself, allow notifications, and your subscription will be stored in Firestore (`pushSubscriptions`).

Whenever a visitor is recorded, both the webhook payload and the push notification contain:
```json
{
  "type": "visitor",
  "message": "👁️ A visitor viewed your portfolio",
  "visitor": {
    "name": "Anonymous",
    "email": "Not provided",
    "isLoggedIn": false
  },
  "metadata": {
    "timestamp": "2024-01-01T12:00:00.000Z",
    "userAgent": "Mozilla/5.0...",
    "referrer": "https://google.com",
    "url": "https://yourportfolio.com"
  }
}
```

**Popular webhook services:**
- **Zapier:** Create a Zap that triggers on webhook → sends email/Slack notification
- **Make.com (formerly Integromat):** Similar to Zapier
- **Discord/Slack webhooks:** Direct integration for team notifications
- **Custom API:** Build your own endpoint to handle notifications

**View visitor logs in Firebase Console:**
1. Go to Firestore Database
2. Check the `visitorLogs` collection
3. Each document contains visitor details and timestamp

### Direct Contact CTA

The Hire section now opens a pre-filled email to `sarojkum822@gmail.com`. Update the `mailto` URL inside `src/components/Hire.jsx`
if you want to change the subject, body, or destination address.

## Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Deployment

You can deploy this portfolio to:
- **Vercel** (Recommended) - `vercel deploy`
- **Netlify** - Drag and drop the `dist` folder
- **GitHub Pages** - Configure in your repository settings
- **Any static hosting service**

## Customization

- Update personal information in component files
- Modify colors in `tailwind.config.js`
- Add/remove sections as needed
- Update social media links in `Hero.jsx` and `Footer.jsx`

## License

MIT License - feel free to use this template for your own portfolio!

## Contact

- **Email**: sarojkum822@gmail.com
- **LinkedIn**: https://www.linkedin.com/in/saroj-kumar-profile-linkdin/
- **GitHub**: https://github.com/sarojkum822


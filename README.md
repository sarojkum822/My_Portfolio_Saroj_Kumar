# Saroj Kumar - Portfolio Website

A modern, fast, and visually stunning portfolio website built with React, Vite, Tailwind CSS, Framer Motion, and Google Gemini.

## Features

- ⚡ **Fast Performance** powered by Vite
- 🎨 **Modern UI** with glassmorphism touches
- 🤖 **Gemini AI Chatbot** for real-time Q&A
- 📱 **Fully Responsive** layouts for every screen size
- 💳 **Razorpay Payments** with “pay what you want” support
- 📑 **One-click Resume Download** via Google Drive
- 📨 **Contact & Notifications** via web forms or EmailJS

## Tech Stack

- **React 18** for the component architecture
- **Vite** for lightning-fast builds
- **Tailwind CSS** for styling
- **Framer Motion** for smooth animations
- **Razorpay** for secure payments
- **Google Gemini** for the integrated chatbot

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn

### Installation

```bash
git clone <your-repo-url>
cd "Study Timer"
npm install
npm run dev
```
Visit `http://localhost:5173` in your browser.

## Configuration

### Step 1: Environment Variables

Create a `.env` file (or copy from `.env.example`) and fill out the keys below:

```
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
VITE_BACKEND_URL=https://your-backend-endpoint (optional, used for secure order creation)
VITE_WEBHOOK_URL=https://your-webhook-or-email-endpoint (optional)
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
VITE_GEMINI_API_KEY=your_gemini_api_key
```

> ⚠️ **Never commit `.env`.** The file is already ignored via `.gitignore`.

### Step 2: Razorpay (optional but recommended)

1. Create a Razorpay account at https://razorpay.com
2. Generate a Key ID/Secret from the dashboard
3. Paste the Key ID into `VITE_RAZORPAY_KEY_ID`
4. (Optional) Deploy a small backend that hits the `/v1/orders` API and provide its URL as `VITE_BACKEND_URL` for secure order creation

### Step 3: Gemini API (for chatbot)

1. Create a project at [Google AI Studio](https://ai.google.dev)
2. Generate a **Gemini API key**
3. Copy the key into `VITE_GEMINI_API_KEY`

### Step 4: Email/Notification Integrations (optional)
- **EmailJS**: Provide the three keys if you want the “Notify Me” modal to send real emails
- **Webhook**: Provide any custom endpoint URL via `VITE_WEBHOOK_URL` for contact form forwarding or automation platforms (Zapier, Make, n8n, etc.)

## Building for Production

```bash
npm run build
```
The optimized bundle lives inside `dist/`.

## Deployment

You can deploy the static build to any host:

- **Vercel** *(recommended)* – `npm run build` + `vercel deploy`
- **Netlify** – drag/drop the `dist` folder
- **GitHub Pages** or any static host

> Don’t forget to configure environment variables in your hosting provider’s dashboard so the chatbot and payment integrations continue to work.

## Customization Tips

- Update personal info, skills, and projects directly inside the components
- Adjust color tokens in `tailwind.config.js`
- Toggle hero CTA links and social profiles in `Hero.jsx` / `Footer.jsx`
- Extend sections (testimonials, stats, etc.) as needed

## License

MIT — you’re free to use and modify this project.

## Contact

- **Email:** [sarojkum822@gmail.com](mailto:sarojkum822@gmail.com)
- **LinkedIn:** https://www.linkedin.com/in/saroj-kumar-profile-linkdin/
- **GitHub:** https://github.com/sarojkum822

# Saroj Kumar - Portfolio Website

A modern, fast, and visually stunning portfolio website built with React, Vite, and Tailwind CSS.

## Features

- ⚡ **Fast Performance** - Built with Vite for lightning-fast builds and optimized bundle sizes
- 🎨 **Modern Design** - Unique glassmorphism design that stands out in the tech crowd
- 📱 **Fully Responsive** - Works seamlessly on all devices
- 💳 **Payment Integration** - Razorpay integration for project hiring with UPI support
- 🎭 **Smooth Animations** - Framer Motion animations for a polished user experience
- 🚀 **SEO Optimized** - Proper meta tags and semantic HTML

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Razorpay** - Payment gateway integration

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

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Configuration

### Razorpay Setup

1. Sign up for a Razorpay account at https://razorpay.com
2. Get your Key ID and Key Secret from the Razorpay Dashboard
3. Update the Razorpay Key ID in `src/components/Hire.jsx`:
   ```javascript
   key: 'YOUR_RAZORPAY_KEY_ID', // Replace with your actual Razorpay Key ID
   ```

### Backend Integration (Recommended)

For production, you should create a backend API to:
- Handle payment order creation securely
- Store form submissions
- Verify payment webhooks

Example backend endpoint structure:
```
POST /api/create-order - Create Razorpay order
POST /api/verify-payment - Verify payment signature
POST /api/submit-form - Store form submission
```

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


# Quick Setup Guide

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Razorpay (Optional for now)**
   - Create a `.env` file in the root directory
   - Add your Razorpay Key ID:
     ```
     VITE_RAZORPAY_KEY_ID=your_key_id_here
     ```
   - Get your keys from: https://dashboard.razorpay.com/app/keys
   - For testing, you can use Razorpay's test mode

3. **Update Resume Link**
   - Open `src/components/Hero.jsx`
   - Find the Resume button (around line 71)
   - Replace the `href="#"` with your Google Drive resume link

4. **Start Development Server**
   ```bash
   npm run dev
   ```

5. **Build for Production**
   ```bash
   npm run build
   ```

## 📝 Important Notes

- **Razorpay Integration**: The payment system is set up but requires your Razorpay Key ID. For production, you should create a backend API to securely handle payment orders and verify webhooks.

- **Resume Link**: Update the resume download link in `Hero.jsx` with your actual Google Drive link.

- **Custom Amount**: If users select "Custom" budget, they'll need to enter the amount manually in the payment flow.

## 🎨 Customization

- Colors: Edit `tailwind.config.js` to change the color scheme
- Content: All personal information is in the component files
- Sections: Add or remove sections in `App.jsx`

## 🔒 Security

For production deployment:
1. Never commit your `.env` file
2. Use environment variables for sensitive data
3. Implement backend API for payment order creation
4. Verify payment signatures on the backend


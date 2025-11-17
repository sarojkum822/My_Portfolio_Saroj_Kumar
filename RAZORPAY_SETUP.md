# Razorpay Setup Guide

## Why QR Code Might Not Work

Razorpay QR codes require an **order_id** to be created first via the backend API. Without an order_id, the payment will work but the QR code option might not appear.

## Solution: Set Up Backend API

### Option 1: Quick Setup with Backend Example

1. **Use the provided backend example** (`backend-example.js`)
2. Deploy it to a service like:
   - Vercel (Serverless Functions)
   - Railway
   - Render
   - Heroku

3. **Update your `.env` file:**
   ```
   VITE_BACKEND_URL=https://your-backend-url.com
   ```

4. **Update `Hire.jsx`** - The code already supports backend integration!

### Option 2: Use Razorpay Orders API Directly (Not Recommended for Production)

For testing only, you can create orders directly, but this exposes your secret key in the frontend (NOT SECURE).

### Option 3: Use a No-Code Backend

Use services like:
- **Zapier** - Create a webhook that calls Razorpay API
- **Make.com** - Similar to Zapier
- **n8n** - Self-hosted automation

## Current Implementation

The current code will work for payments, but for **QR code support**, you need:

1. ✅ Backend API endpoint: `/api/create-order`
2. ✅ Set `VITE_BACKEND_URL` in your `.env` file
3. ✅ The frontend will automatically use the backend if available

## Testing Without Backend

- Payments will work via cards, netbanking, wallets
- QR code might not appear without order_id
- For full QR support, backend is required

## Quick Fix for QR Code (Temporary)

If you want QR codes to work immediately without backend:

1. Go to Razorpay Dashboard
2. Enable "Direct Payment" mode
3. This allows payments without order_id (less secure, not recommended for production)

## Recommended Production Setup

1. **Backend API** - Create orders securely
2. **Webhook Handler** - Verify payments on backend
3. **Environment Variables** - Store keys securely
4. **Payment Verification** - Always verify on backend

See `backend-example.js` for a complete implementation.


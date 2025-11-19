// Example Backend API for Razorpay Order Creation
// This should be implemented on your backend server (Node.js/Express example)

const express = require('express');
const Razorpay = require('razorpay');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Initialize Razorpay with your keys
const razorpay = new Razorpay({
  key_id: 'rzp_test_RfKxZ1JRpdR3fD', // Your Razorpay Key ID
  key_secret: '6yL4l5ZLeAimLOqfgiwiocAL' // Your Razorpay Secret Key (NEVER expose in frontend)
});

// Create Order Endpoint
app.post('/api/create-order', async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt } = req.body;

    const options = {
      amount: amount * 100, // Amount in paise
      currency: currency,
      receipt: receipt || `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);
    
    res.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Verify Payment Endpoint
app.post('/api/verify-payment', async (req, res) => {
  try {
    const { orderId, paymentId, signature } = req.body;

    const crypto = require('crypto');
    const generatedSignature = crypto
      .createHmac('sha256', razorpay.key_secret)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    if (generatedSignature === signature) {
      res.json({ success: true, verified: true });
    } else {
      res.status(400).json({ success: false, verified: false });
    }
  } catch (error) {
    console.error('Error verifying payment:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Webhook Handler (for payment status updates)
app.post('/api/razorpay-webhook', express.raw({ type: 'application/json' }), (req, res) => {
  const signature = req.headers['x-razorpay-signature'];
  const secret = razorpay.key_secret;

  const crypto = require('crypto');
  const shasum = crypto.createHmac('sha256', secret);
  shasum.update(JSON.stringify(req.body));
  const digest = shasum.digest('hex');

  if (signature === digest) {
    const event = req.body;
    // Handle payment events
    console.log('Payment event:', event);
    res.json({ status: 'ok' });
  } else {
    res.status(400).json({ status: 'invalid signature' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// To use this backend:
// 1. Install dependencies: npm install express razorpay cors
// 2. Update the Hire.jsx component to call /api/create-order before opening Razorpay
// 3. Deploy this backend to a service like Vercel, Railway, or Heroku
// 4. Update CORS settings to allow your frontend domain


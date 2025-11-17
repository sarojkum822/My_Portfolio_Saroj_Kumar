# Notification System Setup Guide

The "Notify Me" button allows visitors to contact you directly. Here are setup options:

## Option 1: Webhook (Recommended - Easiest)

### Using Zapier (Free tier available)

1. **Create a Zapier account** at https://zapier.com
2. **Create a new Zap:**
   - Trigger: Webhook by Zapier (Catch Hook)
   - Action: Send Email (Gmail/Outlook) or Send SMS
3. **Copy the webhook URL**
4. **Add to your `.env` file:**
   ```
   VITE_WEBHOOK_URL=https://hooks.zapier.com/hooks/catch/your-webhook-id
   ```

### Using Make.com (formerly Integromat)

Similar to Zapier, create a webhook scenario and use the webhook URL.

## Option 2: EmailJS (Free tier available)

1. **Sign up** at https://www.emailjs.com
2. **Create a service** (Gmail, Outlook, etc.)
3. **Create an email template**
4. **Get your credentials:**
   - Service ID
   - Template ID
   - Public Key
5. **Add to your `.env` file:**
   ```
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

## Option 3: Backend API

Create your own backend endpoint that:
- Receives the form data
- Sends email/SMS/push notification
- Returns success response

Then set:
```
VITE_WEBHOOK_URL=https://your-api.com/api/notify
```

## Option 4: Fallback (No Setup Required)

If no webhook or EmailJS is configured, the system will:
- Open your default email client
- Pre-fill with the contact information
- User can send manually

This works immediately but requires manual action.

## Mobile Push Notifications

For true push notifications to your mobile:

1. **Use a service like:**
   - **Pushbullet** - Free, easy setup
   - **Pushover** - One-time $5 payment
   - **Telegram Bot** - Free, very reliable

2. **Set up webhook** that sends to these services

3. **Example with Pushbullet:**
   - Create access token
   - Use Zapier/Make.com to send Pushbullet notification
   - You'll get instant push on your phone!

## Quick Start (5 minutes)

1. Go to https://zapier.com
2. Create free account
3. Create Zap: Webhook → Gmail (Send Email)
4. Copy webhook URL
5. Add `VITE_WEBHOOK_URL=your-url` to `.env`
6. Done! You'll get emails when someone clicks "Notify Me"

## Testing

1. Fill the "Notify Me" form
2. Submit
3. Check your email/SMS/push notification
4. You should receive the contact information!


# EmailJS Setup Guide

## Step 1: Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (200 emails/month)
3. Verify your email address

## Step 2: Add Email Service
1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail recommended)
4. Connect your Gmail account: `chatrapathireddythigull@gmail.com`
5. Copy the **Service ID** (e.g., `service_abc123`)

## Step 3: Create Email Template
1. Go to **Email Templates**
2. Click **Create New Template**
3. Use this template content:

**Subject:**
```
New Contact Form Message: {{subject}}
```

**Body:**
```
You have a new message from your portfolio contact form:

From: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}
```

4. Save and copy the **Template ID** (e.g., `template_abc123`)

## Step 4: Get Public Key
1. Go to **Account** → **General**
2. Copy your **Public Key** (e.g., `abc123xyz`)

## Step 5: Add Credentials to Your Code
1. Open `src/react-app/components/Contact.tsx`
2. Find the `handleSubmit` function (around line 67)
3. Replace these placeholders:
   ```typescript
   const serviceId = "YOUR_SERVICE_ID";      // e.g., "service_abc123"
   const templateId = "YOUR_TEMPLATE_ID";    // e.g., "template_abc123"
   const publicKey = "YOUR_PUBLIC_KEY";      // e.g., "abc123xyz"
   ```

## Step 6: Test
1. Run `npm run dev`
2. Fill out the contact form
3. Check your Gmail inbox for the test email

## Alternative: Use Environment Variables (Recommended for Production)

Create a `.env` file:
```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Then update Contact.tsx:
```typescript
const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
```

**Note:** Don't commit `.env` to Git. Add it to `.gitignore`.

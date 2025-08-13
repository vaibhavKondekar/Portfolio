# EmailJS Setup Guide

## Step 1: Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email

## Step 2: Create Email Service
1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose "Gmail" (or your preferred email provider)
4. Connect your Gmail account (vaibhavkondekar7897@gmail.com)
5. Note down your **Service ID**

## Step 3: Create Email Template
1. Go to "Email Templates"
2. Click "Create New Template"
3. Use this template:

**Subject:** New Contact Message from {{from_name}}

**Content:**
```
Name: {{from_name}}
Email: {{from_email}}
Message: {{message}}
```

4. Save the template and note down your **Template ID**

## Step 4: Get Public Key
1. Go to "Account" → "API Keys"
2. Copy your **Public Key**

## Step 5: Update Contact Component
Replace these placeholders in `src/components/Contact.jsx`:

```javascript
'YOUR_SERVICE_ID'    // Replace with your Service ID
'YOUR_TEMPLATE_ID'   // Replace with your Template ID  
'YOUR_PUBLIC_KEY'    // Replace with your Public Key
```

## Example:
```javascript
const result = await emailjs.send(
  'service_abc123',           // Your Service ID
  'template_xyz789',          // Your Template ID
  {
    from_name: formData.name,
    from_email: formData.email,
    message: formData.message,
    to_email: 'vaibhavkondekar7897@gmail.com'
  },
  'public_key_123456'         // Your Public Key
);
```

## Step 6: Test
1. Fill out the contact form on your portfolio
2. Submit the form
3. Check your email (vaibhavkondekar7897@gmail.com) for the message

## Free Tier Limits:
- 200 emails per month
- Perfect for portfolio contact forms

## Troubleshooting:
- Make sure all IDs are correct
- Check browser console for errors
- Verify EmailJS service is active
- Ensure Gmail connection is working



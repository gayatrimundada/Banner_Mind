# EmailJS Error Fix: "The recipients address is empty"

## 🔴 Error Explanation

The error **"The recipients address is empty"** (HTTP 422) occurs when your EmailJS template doesn't have a recipient email address configured.

## ✅ Solution

You need to configure the recipient email in your EmailJS template settings. Here's how:

### Step 1: Go to EmailJS Dashboard

1. Log in to [EmailJS Dashboard](https://dashboard.emailjs.com/)
2. Go to **Email Templates**
3. Select your template (the one matching your `REACT_APP_EMAILJS_TEMPLATE_ID`)

### Step 2: Configure Recipient Email

In your template settings, you need to set the **"To Email"** field:

**Option A: Static Recipient (Recommended)**
- In the template editor, find the **"To Email"** field
- Enter your email address: `contact@bannermind.in` (or your desired recipient email)
- Save the template

**Option B: Dynamic Recipient (if needed)**
- If you want to use a dynamic recipient, use: `{{to_email}}` in the "To Email" field
- But you'll need to pass `to_email` in the template parameters

### Step 3: Template Variables

Make sure your EmailJS template includes these variables:
- `{{from_name}}` - Sender's name
- `{{from_email}}` - Sender's email
- `{{message}}` - Message content
- `{{reply_to}}` - Reply-to email (optional)

### Step 4: Verify Environment Variables

Make sure your `.env` file exists in the project root with:

```env
REACT_APP_EMAILJS_SERVICE_ID=your_service_id
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id
REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

**Note:** `REACT_APP_TO_EMAIL` is no longer needed in the code, as the recipient should be set in the EmailJS template itself.

### Step 5: Restart Development Server

After making changes:
```bash
# Stop the server (Ctrl+C)
npm start
```

## 📋 Quick Checklist

- [ ] EmailJS account created
- [ ] Email service created
- [ ] Email template created
- [ ] **"To Email" field is set in template** ← This is the fix!
- [ ] Template variables match: `{{from_name}}`, `{{from_email}}`, `{{message}}`
- [ ] `.env` file has correct credentials
- [ ] Development server restarted

## 🔍 Common Issues

### Issue 1: Template doesn't have "To Email" set
**Fix:** Go to EmailJS dashboard → Templates → Your template → Set "To Email" field

### Issue 2: Template variables don't match
**Fix:** Make sure your template uses `{{from_name}}`, `{{from_email}}`, `{{message}}` exactly as shown

### Issue 3: Environment variables not loaded
**Fix:** 
- Make sure `.env` file is in the project root (not in `src/`)
- Restart the development server after creating/modifying `.env`
- Variable names must start with `REACT_APP_`

## 📧 Example EmailJS Template

Your template should look something like this:

```
Subject: New Contact Form Message from {{from_name}}

From: {{from_name}} ({{from_email}})

Message:
{{message}}

---
Reply to: {{reply_to}}
```

**To Email:** `contact@bannermind.in` (or your email)

## 🆘 Still Having Issues?

1. Check EmailJS dashboard for any error messages
2. Verify your service is active
3. Check that your Public Key is correct
4. Make sure the template ID matches exactly
5. Test the template in EmailJS dashboard first

---

**The main fix:** Set the "To Email" field in your EmailJS template settings!




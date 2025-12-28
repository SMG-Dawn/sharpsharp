# How to Add Environment Variables in Vercel - Step by Step Guide

## Quick Method: Use Online Generator (Easiest)

### Step 1: Generate AUTH_SECRET

1. **Open this link in your browser:** https://generate-secret.vercel.app/32
2. **Copy the generated secret** (it will look like a long random string)
3. **Keep it safe** - you'll need it in the next step

### Step 2: Add to Vercel

1. **Go to Vercel Dashboard:**
   - Visit: https://vercel.com/dashboard
   - Click on your **Godrop** project

2. **Navigate to Settings:**
   - Click the **Settings** tab at the top
   - Click **Environment Variables** in the left sidebar

3. **Add AUTH_SECRET:**
   - Click the **"Add New"** button
   - In the **"Key"** field, type: `AUTH_SECRET`
   - In the **"Value"** field, paste the secret you copied from step 1
   - **Check all three boxes:** Production, Preview, Development
   - Click **"Save"**

4. **Add AUTH_URL:**
   - Click **"Add New"** again
   - In the **"Key"** field, type: `AUTH_URL`
   - In the **"Value"** field, type: `https://godrop-theta.vercel.app`
   - **Check:** Production and Preview (you can skip Development)
   - Click **"Save"**

5. **Redeploy:**
   - Go to the **Deployments** tab
   - Find your latest deployment
   - Click the **⋯** (three dots) button
   - Click **"Redeploy"**
   - Wait for it to finish (usually 1-2 minutes)

## Alternative: Generate Secret Using PowerShell (Windows)

If you prefer to generate it yourself:

1. **Open PowerShell** (search for "PowerShell" in Windows Start menu)

2. **Copy and paste this command:**
   ```powershell
   [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes([System.Guid]::NewGuid().ToString() + [System.Guid]::NewGuid().ToString()))
   ```

3. **Press Enter**

4. **Copy the output** (it will be a long string of random characters)

5. **Use this value** in Step 2 above when adding AUTH_SECRET to Vercel

## What It Should Look Like

After adding both variables, you should see:

```
Environment Variables:
├── AUTH_SECRET          [Production] [Preview] [Development]
├── AUTH_URL             [Production] [Preview]
└── DATABASE_URL         [Production] [Preview] [Development]
```

## Still Confused?

Here's a simple analogy:
- **AUTH_SECRET** = A password that your app uses to encrypt user sessions
- **AUTH_URL** = Your website's address (like your home address)
- **Vercel Environment Variables** = A safe place to store these secrets

Just like you need a password to log into your email, your app needs AUTH_SECRET to handle user logins securely.

## Need Help?

If you're still stuck, here's what to do:

1. **Use the online generator** (easiest method): https://generate-secret.vercel.app/32
2. **Copy the result**
3. **In Vercel:** Settings → Environment Variables → Add New
4. **Paste it** in the Value field
5. **Save and redeploy**

That's it! 🎉



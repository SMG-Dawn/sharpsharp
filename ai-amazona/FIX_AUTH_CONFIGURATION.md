# Fix Authentication Configuration Error

## Problem
You're seeing a "Configuration" error when trying to proceed to checkout. This means NextAuth is missing required environment variables.

## Solution

### Step 1: Add Environment Variables in Vercel

1. Go to your Vercel Dashboard: https://vercel.com/dashboard
2. Select your **Godrop** project
3. Go to **Settings** → **Environment Variables**
4. Add the following variables:

#### Required Variables:

**1. AUTH_SECRET** (Required)

**EASIEST METHOD - Use Online Generator:**
1. Go to: https://generate-secret.vercel.app/32
2. Copy the generated secret (long random string)
3. In Vercel, click "Add New"
4. **Key:** Type `AUTH_SECRET`
5. **Value:** Paste the secret you copied
6. Check boxes: Production, Preview, Development
7. Click "Save"

**Alternative - Generate Yourself:**
- **PowerShell (Windows):** Open PowerShell and run:
  ```powershell
  [Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes([System.Guid]::NewGuid().ToString() + [System.Guid]::NewGuid().ToString()))
  ```
  Then copy the output and use it as the Value above.

**2. AUTH_URL** (Required)
- **Name:** `AUTH_URL`
- **Value:** `https://godrop-theta.vercel.app`
- **Environments:** Select **Production** and **Preview**

**3. DATABASE_URL** (Required - if not already set)
- **Name:** `DATABASE_URL`
- **Value:** Your PostgreSQL connection string
- **Environments:** Select **Production**, **Preview**, and **Development**

### Step 2: Redeploy

After adding the environment variables:

1. Go to the **Deployments** tab in Vercel
2. Click the **⋯** (three dots) on the latest deployment
3. Click **Redeploy**

### Step 3: Verify

1. Wait for the deployment to complete
2. Try accessing the checkout page again
3. The authentication should now work properly

## Why This Happens

NextAuth v5 (which this project uses) requires:
- `AUTH_SECRET` - Used to encrypt JWT tokens and session data
- `AUTH_URL` - The base URL of your application (required for OAuth callbacks)

Without these variables, NextAuth cannot properly initialize, resulting in the "Configuration" error.

## Alternative: Using NEXTAUTH_SECRET (Backwards Compatible)

The code also supports `NEXTAUTH_SECRET` for backwards compatibility, but `AUTH_SECRET` is preferred for NextAuth v5.

## Still Having Issues?

1. **Check Vercel Logs:**
   - Go to your Vercel project
   - Click on the deployment
   - Check the "Functions" tab for any errors

2. **Verify Variables Are Set:**
   - In Vercel, go to Settings → Environment Variables
   - Make sure the variables are visible and have values
   - Ensure they're enabled for the correct environments

3. **Clear Browser Cache:**
   - Clear cookies and cache
   - Try in an incognito/private window

4. **Check Database Connection:**
   - Ensure `DATABASE_URL` is correct
   - Verify the database is accessible


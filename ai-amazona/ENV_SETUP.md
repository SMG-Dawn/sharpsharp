# Environment Variables Setup Guide

This guide will help you set up all the required environment variables for your GoDrop application on Vercel.

## Required Environment Variables

### 1. Database (PostgreSQL) - **REQUIRED**
```
DATABASE_URL=postgresql://user:password@host:port/database
```

**How to get this:**
- Sign up for a free PostgreSQL database at [Vercel Postgres](https://vercel.com/storage/postgres), [Supabase](https://supabase.com), [Neon](https://neon.tech), or [Railway](https://railway.app)
- Copy the connection string they provide
- It should look like: `postgresql://postgres:password@host.region.provider.com:5432/dbname`

### 2. NextAuth Configuration - **REQUIRED**
```
NEXTAUTH_SECRET=your-random-secret-here
NEXTAUTH_URL=https://your-app.vercel.app
```

**How to generate NEXTAUTH_SECRET:**
- Run this command in your terminal: `openssl rand -base64 32`
- Or use an online generator: https://generate-secret.vercel.app/32
- Copy the generated string

**NEXTAUTH_URL:**
- For production: `https://godrop-theta.vercel.app` (or your custom domain)
- For local development: `http://localhost:3000`

### 3. Stripe (Optional - for payments)
```
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

**How to get this:**
- Sign up at [Stripe](https://stripe.com)
- Go to Developers → API keys
- Copy your test keys (or live keys for production)

### 4. OAuth Providers (Optional - for social login)
```
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
```

## Step-by-Step Setup on Vercel

1. **Go to your Vercel Dashboard**
   - Visit https://vercel.com/dashboard
   - Select your project (Godrop)

2. **Navigate to Settings**
   - Click on your project
   - Go to the "Settings" tab
   - Click on "Environment Variables" in the left sidebar

3. **Add Environment Variables**
   - Click "Add New"
   - Enter the variable name (e.g., `DATABASE_URL`)
   - Enter the value
   - Select the environments (Production, Preview, Development)
   - Click "Save"

4. **Add all required variables:**
   - `DATABASE_URL` (Production, Preview, Development)
   - `NEXTAUTH_SECRET` (Production, Preview, Development)
   - `NEXTAUTH_URL` (Production, Preview)
   - `STRIPE_SECRET_KEY` (Production, Preview) - Optional
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (Production, Preview) - Optional

5. **Redeploy your application**
   - After adding variables, go to the "Deployments" tab
   - Click the three dots (⋯) on the latest deployment
   - Click "Redeploy"

## Quick Setup Commands

### Generate NEXTAUTH_SECRET (Windows PowerShell)
```powershell
[Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes([System.Guid]::NewGuid().ToString() + [System.Guid]::NewGuid().ToString()))
```

### Generate NEXTAUTH_SECRET (Mac/Linux)
```bash
openssl rand -base64 32
```

## Important Notes

- ⚠️ **Never commit `.env` files to Git** - They're already in `.gitignore`
- 🔒 **Keep your secrets secure** - Don't share them publicly
- 🔄 **Redeploy after adding variables** - Changes take effect after redeployment
- ✅ **Test locally first** - Set up a local `.env` file for development

## Local Development Setup

Create a `.env` file in the `ai-amazona` directory with:

```env
DATABASE_URL=postgresql://user:password@host:port/database
NEXTAUTH_SECRET=your-secret-here
NEXTAUTH_URL=http://localhost:3000
STRIPE_SECRET_KEY=sk_test_... (optional)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_... (optional)
```

Then run:
```bash
npm run dev
```

## Troubleshooting

- **"Environment variable not found"**: Make sure you've added the variable in Vercel and redeployed
- **"Invalid DATABASE_URL"**: Check that your connection string starts with `postgresql://` or `postgres://`
- **"NEXTAUTH_SECRET is missing"**: Generate a secret and add it to Vercel
- **Database connection errors**: Verify your DATABASE_URL is correct and the database is accessible



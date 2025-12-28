# Quick Environment Variables Setup

## Minimum Required Variables for Vercel

Add these in your Vercel project settings (Settings → Environment Variables):

### 1. DATABASE_URL (REQUIRED)
```
postgresql://user:password@host:port/database
```

**Get a free database:**
- **Vercel Postgres**: https://vercel.com/storage/postgres (easiest, integrates with Vercel)
- **Supabase**: https://supabase.com (free tier available)
- **Neon**: https://neon.tech (free tier available)

### 2. NEXTAUTH_SECRET (REQUIRED)
Generate a random secret. Run this command:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Or use this online generator: https://generate-secret.vercel.app/32

### 3. NEXTAUTH_URL (REQUIRED)
```
https://godrop-theta.vercel.app
```

## Steps to Add in Vercel:

1. Go to https://vercel.com/dashboard
2. Click on your project (Godrop)
3. Click **Settings** tab
4. Click **Environment Variables** in the left menu
5. Add each variable:
   - Click **Add New**
   - Enter name (e.g., `DATABASE_URL`)
   - Enter value
   - Select **Production**, **Preview**, and **Development**
   - Click **Save**
6. After adding all variables, go to **Deployments** tab
7. Click **⋯** (three dots) on latest deployment
8. Click **Redeploy**

## Example Values:

```
DATABASE_URL=postgresql://postgres:password@db.xxxxx.supabase.co:5432/postgres
NEXTAUTH_SECRET=your-generated-secret-here
NEXTAUTH_URL=https://godrop-theta.vercel.app
```

## Optional (for payments):
```
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

Get these from: https://dashboard.stripe.com/apikeys



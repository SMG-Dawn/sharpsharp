# Setting Up Prisma Postgres on Vercel

## Step-by-Step Guide

### 1. In Vercel Dashboard
- Go to your project (Godrop)
- Click on **Storage** tab (or look for "Add Database" / "Marketplace")
- Find **"Prisma Postgres"** or **"Postgres"**
- Click **Create** or **Add**

### 2. Configure Database
- **Name**: Leave default or name it (e.g., "godrop-db")
- **Region**: Choose closest to your users (e.g., "US East" or "Europe")
- **Plan**: Start with **Hobby** (free tier) - you can upgrade later
- Click **Create**

### 3. Get Connection String
After creation, Vercel will:
- Automatically add `DATABASE_URL` to your environment variables
- Show you the connection string (starts with `postgresql://`)

### 4. Verify Environment Variable
- Go to **Settings** → **Environment Variables**
- You should see `DATABASE_URL` already added
- If not, copy the connection string and add it manually

### 5. Run Database Migrations
After the database is created, you need to run migrations:

**Option A: Using Vercel CLI (Recommended)**
```bash
# Install Vercel CLI if you haven't
npm i -g vercel

# Link your project
vercel link

# Pull environment variables
vercel env pull

# Run migrations
npx prisma migrate deploy
```

**Option B: Using Vercel Dashboard**
- Go to **Deployments** tab
- Click on latest deployment
- Go to **Functions** tab
- You can run commands there, or add a build command

**Option C: Add to package.json**
Add this script to run migrations automatically:
```json
"scripts": {
  "postinstall": "prisma generate",
  "vercel-build": "prisma generate && prisma migrate deploy && next build"
}
```

### 6. Seed Database (Optional)
After migrations, seed initial data:
```bash
npx prisma db seed
```

### 7. Redeploy
- Go to **Deployments**
- Click **⋯** on latest deployment
- Click **Redeploy**

## What Happens Next

1. ✅ Database is created
2. ✅ `DATABASE_URL` is automatically added to environment variables
3. ✅ You can run migrations
4. ✅ Your app connects to the database
5. ✅ Products page will work!

## Troubleshooting

**"Environment variable not found"**
- Check Settings → Environment Variables
- Make sure `DATABASE_URL` is there
- Redeploy after adding

**"Migration failed"**
- Make sure you're using the correct Prisma schema
- Check that `provider = "postgresql"` in `prisma/schema.prisma`

**"Connection timeout"**
- Check your database region matches your Vercel region
- Verify the connection string is correct



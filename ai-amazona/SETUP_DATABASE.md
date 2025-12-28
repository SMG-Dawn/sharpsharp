# Setting Up Prisma Postgres Database - Step by Step

Follow these steps to connect your existing GoDrop project to Prisma Postgres on Vercel.

## Prerequisites

1. ✅ You already have a Next.js project with Prisma configured
2. ✅ Your project is already deployed on Vercel
3. ⚠️ You need to install Vercel CLI (if not already installed)

## Step 1: Install Vercel CLI (if needed)

```bash
npm install -g vercel
```

Or use npx (no installation needed):
```bash
npx vercel --version
```

## Step 2: Create Prisma Postgres Database in Vercel

1. Go to your Vercel Dashboard: https://vercel.com/dashboard
2. Click on your **Godrop** project
3. Go to **Storage** tab (or look for "Add Database" / "Marketplace")
4. Click **"Create Database"** or find **"Prisma Postgres"** in Marketplace
5. Select **"Prisma Postgres"** or **"Postgres"**
6. Configure:
   - **Name**: Leave default or name it (e.g., "godrop-db")
   - **Region**: Choose closest to your users
   - **Plan**: Select **Hobby** (free tier)
7. Click **Create**

✅ Vercel will automatically add `DATABASE_URL` to your environment variables!

## Step 3: Connect Vercel Project Locally

Navigate to your project directory and link it:

```bash
cd ai-amazona
vercel link
```

**What this does:**
- Links your local project to your Vercel project
- You'll be asked to:
  - Select your Vercel team/account
  - Select your project (Godrop)
  - Confirm settings

## Step 4: Pull Database URL from Vercel

Pull the `DATABASE_URL` environment variable to your local `.env` file:

```bash
vercel env pull .env.local
```

**What this does:**
- Creates/updates `.env.local` file
- Pulls `DATABASE_URL` from Vercel
- You can now use the database locally

## Step 5: Add Other Required Environment Variables

You still need to add these manually in Vercel Dashboard:

1. Go to **Settings** → **Environment Variables**
2. Add these variables:

   **NEXTAUTH_SECRET:**
   ```
   Name: NEXTAUTH_SECRET
   Value: T8PJLosjwBSF04qS1v2l1F4U5eFpS/CRpIeJxkHXwxg=
   Environments: ✅ Production, ✅ Preview, ✅ Development
   ```

   **NEXTAUTH_URL:**
   ```
   Name: NEXTAUTH_URL
   Value: https://godrop-theta.vercel.app
   Environments: ✅ Production, ✅ Preview
   ```

## Step 6: Run Database Migrations

Create the database schema in your Prisma Postgres instance:

```bash
npx prisma migrate dev --name init
```

**What this does:**
- Creates migration files in `prisma/migrations/`
- Applies the schema to your remote database
- Creates all tables (User, Product, Order, etc.)

**Note:** If you get an error about existing migrations, you can use:
```bash
npx prisma migrate deploy
```

## Step 7: Seed the Database

Create sample data so your app has products to display:

```bash
npx prisma db seed
```

**What this does:**
- Runs `prisma/seed.ts`
- Creates sample users, categories, products, and orders
- Your products page will now show items!

## Step 8: Verify Everything Works

1. **Check your local environment:**
   ```bash
   npm run dev
   ```
   Visit http://localhost:3000/products - you should see products!

2. **Redeploy on Vercel:**
   - Go to Vercel Dashboard → Deployments
   - Click **⋯** on latest deployment
   - Click **Redeploy**
   - Or push to GitHub (auto-deploys)

## Step 9: Verify Production

After redeploy, visit:
- https://godrop-theta.vercel.app/products
- Should now show products without errors!

## Troubleshooting

### "vercel: command not found"
```bash
npm install -g vercel
# Or use: npx vercel
```

### "Environment variable not found"
- Check Vercel Dashboard → Settings → Environment Variables
- Make sure `DATABASE_URL` is there (should be auto-added)
- Redeploy after adding variables

### "Migration failed"
- Make sure `DATABASE_URL` is correct
- Check that database is created in Vercel
- Try: `npx prisma migrate deploy` instead

### "Connection timeout"
- Verify database region matches Vercel region
- Check connection string format

## Quick Command Reference

```bash
# 1. Link project
vercel link

# 2. Pull environment variables
vercel env pull .env.local

# 3. Run migrations
npx prisma migrate dev --name init

# 4. Seed database
npx prisma db seed

# 5. Test locally
npm run dev

# 6. Deploy (or just push to GitHub)
vercel deploy
# OR
git push
```

## What's Next?

After setup:
- ✅ Database is connected
- ✅ Products are seeded
- ✅ Products page works
- ✅ Authentication works
- ✅ Ready for production!



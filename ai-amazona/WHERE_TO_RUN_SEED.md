# Where to Run the Database Seed Command

## Option 1: Run Locally (Recommended for First Time)

### Step 1: Navigate to Project Directory

Open PowerShell or Terminal and navigate to your project:

```powershell
cd C:\Users\USER\Desktop\ghanamall\ai-amazona
```

### Step 2: Pull Environment Variables from Vercel

```powershell
vercel link
vercel env pull .env.local
```

This downloads your `DATABASE_URL` from Vercel to a local `.env.local` file.

### Step 3: Run the Seed Command

**In the same directory (`ai-amazona`), run:**

```powershell
npx prisma db seed
```

**OR use the script:**

```powershell
.\scripts\seed-database.ps1
```

---

## Option 2: Run via Vercel CLI (Alternative)

If you have Vercel CLI installed globally:

```powershell
# From anywhere, but make sure you're linked
cd C:\Users\USER\Desktop\ghanamall\ai-amazona
vercel env pull
npx prisma db seed
```

---

## Option 3: Run in Vercel Dashboard (For Production)

1. Go to Vercel Dashboard → Your Project
2. Go to **Settings** → **Functions**
3. You can add a post-deploy hook, but it's easier to run locally

---

## Quick Visual Guide

```
Your Computer
└── C:\Users\USER\Desktop\ghanamall\
    └── ai-amazona\  ← RUN COMMANDS HERE
        ├── prisma\
        │   └── seed.ts
        ├── scripts\
        │   └── seed-database.ps1
        └── package.json
```

**Commands to run in `ai-amazona` folder:**

```powershell
# 1. Navigate there
cd C:\Users\USER\Desktop\ghanamall\ai-amazona

# 2. Pull database connection
vercel env pull .env.local

# 3. Seed database
npx prisma db seed
```

---

## Verify You're in the Right Place

Before running, check you're in the correct directory:

```powershell
# Should show: C:\Users\USER\Desktop\ghanamall\ai-amazona
pwd

# Should show package.json and prisma folder
ls
```

---

## What Happens When You Run It

1. ✅ Connects to your Vercel PostgreSQL database
2. ✅ Creates 3 categories
3. ✅ Creates 6 products
4. ✅ Creates 2 test users
5. ✅ Creates 100 sample orders

Then your products will appear on the website!



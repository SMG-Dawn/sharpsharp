# Quick Fix: Get DATABASE_URL

## The Problem
Your `DATABASE_URL` is missing or invalid. You need to get it from Vercel.

## Solution: Get DATABASE_URL from Vercel Dashboard

### Step 1: Go to Vercel Dashboard
1. Visit: https://vercel.com/dashboard
2. Click on your **Godrop** project

### Step 2: Get DATABASE_URL

**Option A: From Storage (Recommended)**
1. Click **Storage** tab
2. Find your **Prisma Postgres** database
3. Click on it
4. Copy the **Connection String** (starts with `postgresql://`)

**Option B: From Environment Variables**
1. Go to **Settings** → **Environment Variables**
2. Find `DATABASE_URL`
3. Click the eye icon to reveal it
4. Copy the value

### Step 3: Create .env.local File

In PowerShell, run these commands:

```powershell
# Make sure you're in the right folder
cd C:\Users\USER\Desktop\ghanamall\ai-amazona

# Create .env.local file (replace with YOUR actual connection string)
@"
DATABASE_URL=postgresql://your-connection-string-here
"@ | Out-File -FilePath .env.local -Encoding utf8
```

**OR manually:**
1. Open Notepad
2. Paste your DATABASE_URL:
   ```
   DATABASE_URL=postgresql://user:password@host:port/database
   ```
3. Save as `.env.local` in the `ai-amazona` folder
4. Make sure it's saved as `.env.local` (not `.env.local.txt`)

### Step 4: Verify

```powershell
# Check the file was created
Get-Content .env.local

# Should show:
# DATABASE_URL=postgresql://...
```

### Step 5: Seed Database

```powershell
npx prisma db seed
```

## Example DATABASE_URL Format

Your DATABASE_URL should look like:
```
postgresql://postgres:password@db.xxxxx.supabase.co:5432/postgres
```

Or:
```
postgresql://user:password@host.prisma.io:5432/database
```

## If You Don't Have a Database Yet

1. Go to Vercel Dashboard → Your Project
2. Click **Storage** tab
3. Click **Create Database**
4. Select **Prisma Postgres**
5. Choose **Hobby** (free) plan
6. Click **Create**
7. Copy the connection string
8. Add it to `.env.local`



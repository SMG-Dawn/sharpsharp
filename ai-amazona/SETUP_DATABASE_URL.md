# How to Get and Set DATABASE_URL

## Problem
You're getting this error:
```
error: Error validating datasource `db`: the URL must start with the protocol `postgresql://` or `postgres://`.
```

This means `DATABASE_URL` is missing or incorrect.

## Solution: Get DATABASE_URL from Vercel

### Option 1: Using Vercel Dashboard (Easiest)

1. **Go to Vercel Dashboard:**
   - Visit: https://vercel.com/dashboard
   - Click on your **Godrop** project

2. **Get DATABASE_URL:**
   - Go to **Settings** → **Storage**
   - Find your **Prisma Postgres** database
   - Click on it
   - Copy the **Connection String** (starts with `postgresql://`)

3. **Or from Environment Variables:**
   - Go to **Settings** → **Environment Variables**
   - Find `DATABASE_URL`
   - Click to reveal the value
   - Copy it

4. **Create `.env.local` file:**
   - In your `ai-amazona` folder, create a file named `.env.local`
   - Add this line:
     ```
     DATABASE_URL=postgresql://your-connection-string-here
     ```
   - Replace with the actual connection string you copied

### Option 2: Using Vercel CLI (If Installed)

```powershell
# Install Vercel CLI globally (if not installed)
npm install -g vercel

# Or use npx (no installation needed)
npx vercel env pull .env.local
```

### Option 3: Manual Setup

1. **Get connection string from Vercel Dashboard:**
   - Settings → Storage → Your Database → Connection String

2. **Create `.env.local` file in `ai-amazona` folder:**
   ```
   DATABASE_URL=postgresql://user:password@host:port/database
   ```

3. **Example format:**
   ```
   DATABASE_URL=postgresql://postgres:password@db.xxxxx.supabase.co:5432/postgres
   ```

## Verify Setup

After creating `.env.local`, verify it:

```powershell
# Check if file exists and has content
Get-Content .env.local

# Should show:
# DATABASE_URL=postgresql://...
```

## Then Seed Database

Once `DATABASE_URL` is set:

```powershell
npx prisma db seed
```

## Troubleshooting

### "DATABASE_URL not found"
- Make sure `.env.local` file exists in `ai-amazona` folder
- Check the file has `DATABASE_URL=postgresql://...`
- Make sure it starts with `postgresql://` or `postgres://`

### "Cannot connect to database"
- Verify the connection string is correct
- Check database is accessible
- Ensure database exists in Vercel

### "Vercel CLI not found"
- Use Option 1 (Vercel Dashboard) instead
- Or install: `npm install -g vercel`
- Or use: `npx vercel env pull .env.local`



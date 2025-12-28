# Quick Guide: Seed Your Database

## Problem
Your product catalog is empty because the database hasn't been seeded with products yet.

## Solution: Seed the Database

### Step 1: Get Database Connection

**Option A: Using Vercel CLI (Recommended)**
```bash
cd ai-amazona
vercel link
vercel env pull .env.local
```

**Option B: Manual Setup**
- Go to Vercel Dashboard → Your Project → Settings → Environment Variables
- Copy `DATABASE_URL`
- Create `.env.local` file:
  ```
  DATABASE_URL=your-postgresql-connection-string
  ```

### Step 2: Seed the Database

**Windows (PowerShell):**
```powershell
cd ai-amazona
.\scripts\seed-database.ps1
```

**Mac/Linux:**
```bash
cd ai-amazona
chmod +x scripts/seed-database.sh
./scripts/seed-database.sh
```

**Or use npm directly:**
```bash
npx prisma db seed
```

### Step 3: Verify

1. Visit your products page: `https://godrop-theta.vercel.app/products`
2. You should see 6 products:
   - Classic White T-Shirt
   - Graphic Print T-Shirt
   - Classic Blue Jeans
   - Slim Fit Black Jeans
   - Classic Sneakers
   - Running Shoes

## What Gets Created

- ✅ **3 Categories**: T-shirts, Jeans, Shoes
- ✅ **6 Products** with images and prices
- ✅ **2 Test Users**:
  - Admin: `admin@example.com` / `admin123`
  - User: `user@example.com` / `user123`
- ✅ **100 Sample Orders** for testing

## Troubleshooting

### "DATABASE_URL not found"
```bash
# Pull from Vercel
vercel env pull .env.local

# Or set manually
$env:DATABASE_URL="your-connection-string"  # PowerShell
export DATABASE_URL="your-connection-string"  # Bash
```

### "Cannot connect to database"
- Verify DATABASE_URL is correct
- Check database is accessible
- Ensure database exists in Vercel Storage

### "Seed command failed"
```bash
# Generate Prisma Client first
npx prisma generate

# Then seed
npx prisma db seed
```

## After Seeding

Your products page will show:
- ✅ Product cards with images
- ✅ Categories in sidebar
- ✅ Search and filters working
- ✅ All 6 products visible

## Need Help?

Check the full guide: `SEED_DATABASE.md`



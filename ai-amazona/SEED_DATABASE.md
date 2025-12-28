# How to Seed the Database with Products

Your product catalog is empty because the database hasn't been seeded yet. Follow these steps to add sample products.

## Quick Solution

### Option 1: Seed via Vercel CLI (Recommended)

1. **Link your project locally:**
   ```bash
   cd ai-amazona
   vercel link
   ```

2. **Pull environment variables:**
   ```bash
   vercel env pull .env.local
   ```

3. **Seed the database:**
   ```bash
   npx prisma db seed
   ```

### Option 2: Seed via Vercel Dashboard

1. Go to your Vercel project dashboard
2. Go to **Settings** → **Functions**
3. Add a post-deploy hook or use Vercel CLI

### Option 3: Manual Seeding Script

Create a script to seed the database:

```bash
# Make sure DATABASE_URL is set
npx ts-node --compiler-options '{"module":"CommonJS"}' prisma/seed.ts
```

## What Gets Seeded

The seed script creates:
- ✅ **3 Categories**: T-shirts, Jeans, Shoes
- ✅ **6 Products**: 
  - 2 T-shirts (Classic White, Graphic Print)
  - 2 Jeans (Classic Blue, Slim Fit Black)
  - 2 Shoes (Classic Sneakers, Running Shoes)
- ✅ **2 Users**: Admin and Regular user
- ✅ **100 Sample Orders**: For testing

## Verify Seeding

After seeding, check:
1. Visit `/products` - should show 6 products
2. Visit `/api/products` - should return products array
3. Check database directly (if you have access)

## Troubleshooting

### "DATABASE_URL not found"
- Make sure you've pulled env vars: `vercel env pull .env.local`
- Or set it manually in `.env.local`

### "Cannot connect to database"
- Verify DATABASE_URL is correct
- Check database is accessible
- Ensure database exists in Vercel

### "Seed command not found"
- Check `package.json` has seed script configured
- Run: `npm install` to ensure dependencies are installed

## After Seeding

Once seeded, your products page should display:
- Product cards with images
- Categories in sidebar
- Search and filters working
- All 6 products visible



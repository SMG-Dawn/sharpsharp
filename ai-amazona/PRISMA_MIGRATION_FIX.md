# Prisma Migration Fix

## Issue
The migration lock file was set to `sqlite` but the schema uses `postgresql`, causing build failures.

## Solution

### For Local Development:
1. Delete old migrations (already done)
2. Create new PostgreSQL migration:
   ```bash
   npx prisma migrate dev --name init_postgresql
   ```

### For Production (Vercel):
The `vercel-build` script has been updated to skip `prisma migrate deploy` since:
- Migrations should be run manually after database setup
- Or use Vercel's post-deploy hooks
- Or run migrations via Vercel CLI before deployment

### Manual Migration Steps:

1. **After setting up database in Vercel:**
   ```bash
   # Pull environment variables
   vercel env pull .env.local
   
   # Create migration
   npx prisma migrate dev --name init_postgresql
   
   # Or deploy existing migrations
   npx prisma migrate deploy
   ```

2. **Or use Vercel CLI:**
   ```bash
   vercel env pull
   npx prisma migrate deploy
   ```

### Alternative: Baseline Migration

If the database already has the schema (from seed or manual setup), you can mark migrations as applied:

```bash
npx prisma migrate resolve --applied init_postgresql
```

## Next Steps

1. Set up PostgreSQL database in Vercel
2. Run migrations manually or via CI/CD
3. Seed the database if needed



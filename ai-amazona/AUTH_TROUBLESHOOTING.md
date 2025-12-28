# Authentication Troubleshooting Guide

## Common Issues and Solutions

### Issue 1: "Sign in page not found" or 404 error

**Solution:**
1. Make sure the sign-in page exists at `/app/auth/signin/page.tsx`
2. Check that `auth.config.ts` has `signIn: '/auth/signin'` configured
3. Check that `auth.ts` has the pages enabled (not commented out)

### Issue 2: "Invalid credentials" error

**Possible causes:**
- User doesn't exist in database
- Password is incorrect
- Database connection issue

**Solution:**
1. Make sure database is seeded:
   ```bash
   npx prisma db seed
   ```

2. Test with seeded accounts:
   - Admin: `admin@example.com` / `admin123`
   - User: `user@example.com` / `user123`

3. Create a new account via sign-up page

### Issue 3: "NEXTAUTH_SECRET is missing"

**Solution:**
1. Add `NEXTAUTH_SECRET` to Vercel environment variables
2. Generate a secret:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
   ```
3. Add to Vercel: Settings → Environment Variables

### Issue 4: Redirect not working after sign in

**Solution:**
1. Check that `callbackUrl` parameter is being passed
2. Verify redirect callback in `auth.ts`
3. Check browser console for errors

### Issue 5: "Cannot read properties of undefined"

**Solution:**
1. Make sure session is properly loaded
2. Check that `NEXTAUTH_URL` is set in environment variables
3. For production: `NEXTAUTH_URL=https://godrop-theta.vercel.app`

## Quick Fixes

### Reset and Test

1. **Clear browser cache and cookies**
2. **Check environment variables in Vercel:**
   - `NEXTAUTH_SECRET` ✅
   - `NEXTAUTH_URL` ✅
   - `DATABASE_URL` ✅

3. **Test locally:**
   ```bash
   npm run dev
   ```
   Visit: http://localhost:3000/auth/signin

4. **Check database:**
   ```bash
   npx prisma studio
   ```
   Verify users exist in the database

## Test Accounts

After seeding the database, use these accounts:

- **Admin Account:**
  - Email: `admin@example.com`
  - Password: `admin123`

- **User Account:**
  - Email: `user@example.com`
  - Password: `user123`

## Still Having Issues?

1. Check browser console for errors (F12)
2. Check Vercel deployment logs
3. Verify all environment variables are set
4. Make sure database is accessible
5. Check that Prisma Client is generated: `npx prisma generate`



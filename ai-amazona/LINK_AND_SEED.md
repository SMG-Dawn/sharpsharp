# Link Project to Vercel and Seed Database

## Step 1: Link Your Project

Run these commands in PowerShell:

```powershell
# Make sure you're in the right folder
cd C:\Users\USER\Desktop\ghanamall\ai-amazona

# Link to Vercel project
npx vercel link
```

**When prompted:**
- Select your Vercel account/team
- Select your project: **Godrop** (or whatever it's named)
- Confirm settings

## Step 2: Pull Environment Variables

```powershell
npx vercel env pull .env.local
```

This will create `.env.local` with your `DATABASE_URL`.

## Step 3: Seed Database

```powershell
npx prisma db seed
```

---

## Option 2: Manual Setup (If Linking Doesn't Work)

### Get DATABASE_URL from Vercel Dashboard:

1. **Go to:** https://vercel.com/dashboard
2. **Click** your **Godrop** project
3. **Go to:** Settings → Environment Variables
4. **Find:** `DATABASE_URL`
5. **Click** the eye icon to reveal it
6. **Copy** the value

### Create .env.local File:

**In PowerShell:**
```powershell
cd C:\Users\USER\Desktop\ghanamall\ai-amazona

# Replace YOUR_CONNECTION_STRING with the actual value from Vercel
$databaseUrl = "YOUR_CONNECTION_STRING"
"DATABASE_URL=$databaseUrl" | Out-File -FilePath .env.local -Encoding utf8
```

**Or manually:**
1. Open Notepad
2. Type: `DATABASE_URL=postgresql://your-connection-string`
3. Save as `.env.local` in `ai-amazona` folder
4. Make sure it's `.env.local` not `.env.local.txt`

### Then Seed:

```powershell
npx prisma db seed
```



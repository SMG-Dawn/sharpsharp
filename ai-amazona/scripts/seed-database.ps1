# Database Seeding Script for GoDrop (PowerShell)
# This script seeds the database with sample products, categories, and users

Write-Host "🌱 Seeding GoDrop Database..." -ForegroundColor Cyan
Write-Host ""

# Check if DATABASE_URL is set
if (-not $env:DATABASE_URL) {
    Write-Host "❌ Error: DATABASE_URL environment variable is not set" -ForegroundColor Red
    Write-Host "   Please set it or pull from Vercel: vercel env pull .env.local" -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ DATABASE_URL found" -ForegroundColor Green
Write-Host ""

# Generate Prisma Client
Write-Host "🔧 Generating Prisma Client..." -ForegroundColor Cyan
npx prisma generate

# Seed the database
Write-Host "🌱 Seeding database..." -ForegroundColor Cyan
npx prisma db seed

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Database seeded successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Created:" -ForegroundColor Yellow
    Write-Host "  - 3 Categories (T-shirts, Jeans, Shoes)"
    Write-Host "  - 6 Products"
    Write-Host "  - 2 Users (admin@example.com, user@example.com)"
    Write-Host "  - 100 Sample Orders"
    Write-Host ""
    Write-Host "Visit /products to see your products!" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "❌ Seeding failed. Check the error above." -ForegroundColor Red
    exit 1
}



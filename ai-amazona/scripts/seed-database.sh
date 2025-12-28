#!/bin/bash

# Database Seeding Script for GoDrop
# This script seeds the database with sample products, categories, and users

echo "🌱 Seeding GoDrop Database..."
echo ""

# Check if DATABASE_URL is set
if [ -z "$DATABASE_URL" ]; then
  echo "❌ Error: DATABASE_URL environment variable is not set"
  echo "   Please set it or pull from Vercel: vercel env pull .env.local"
  exit 1
fi

echo "✅ DATABASE_URL found"
echo ""

# Generate Prisma Client
echo "🔧 Generating Prisma Client..."
npx prisma generate

# Seed the database
echo "🌱 Seeding database..."
npx prisma db seed

if [ $? -eq 0 ]; then
  echo ""
  echo "✅ Database seeded successfully!"
  echo ""
  echo "Created:"
  echo "  - 3 Categories (T-shirts, Jeans, Shoes)"
  echo "  - 6 Products"
  echo "  - 2 Users (admin@example.com, user@example.com)"
  echo "  - 100 Sample Orders"
  echo ""
  echo "Visit /products to see your products!"
else
  echo ""
  echo "❌ Seeding failed. Check the error above."
  exit 1
fi



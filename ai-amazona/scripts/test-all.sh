#!/bin/bash

# Test Automation Script for GoDrop
# This script runs all tests and generates reports

set -e

echo "🧪 Starting Test Suite for GoDrop..."
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Step 1: Install dependencies
echo -e "${BLUE}📦 Installing dependencies...${NC}"
npm ci

# Step 2: Generate Prisma Client
echo -e "${BLUE}🔧 Generating Prisma Client...${NC}"
npx prisma generate

# Step 3: Run unit tests
echo -e "${BLUE}🧪 Running unit tests...${NC}"
npm run test:coverage || {
  echo -e "${RED}❌ Unit tests failed${NC}"
  exit 1
}

# Step 4: Run E2E tests
echo -e "${BLUE}🎭 Running E2E tests...${NC}"
npm run test:e2e || {
  echo -e "${RED}❌ E2E tests failed${NC}"
  exit 1
}

# Step 5: Run linting
echo -e "${BLUE}🔍 Running linter...${NC}"
npm run lint || {
  echo -e "${RED}❌ Linting failed${NC}"
  exit 1
}

# Step 6: Build check
echo -e "${BLUE}🏗️  Building application...${NC}"
npm run build || {
  echo -e "${RED}❌ Build failed${NC}"
  exit 1
}

echo ""
echo -e "${GREEN}✅ All tests passed!${NC}"
echo -e "${GREEN}📊 Coverage report: ./coverage/index.html${NC}"
echo -e "${GREEN}🎭 E2E report: ./playwright-report/index.html${NC}"



# Enatega Integration Guide for SharpSharp

## Overview
This guide explains how to integrate the Enatega food delivery solution into your SharpSharp Next.js application.

## Current Status
✅ Repository cloned to `enatega-temp/`
📋 Integration plan created
🔄 Logo replacement in progress

## Architecture Overview

### Enatega Structure:
- **Admin Dashboard**: React app with Apollo GraphQL
- **CustomerApp**: React Native mobile app
- **RiderApp**: React Native mobile app

### SharpSharp Structure:
- **Admin Dashboard**: Next.js with Prisma/PostgreSQL
- **Web App**: Next.js e-commerce platform
- **Mobile Apps**: Need to be set up separately

## Integration Strategy

### Phase 1: Logo & Branding Replacement (Current)
1. Replace all Enatega logos with SharpSharp logo
2. Update app names and branding text
3. Update color schemes to match SharpSharp

### Phase 2: Admin Dashboard Features
Extract and adapt useful features:
- Real-time order updates
- Rider management
- Enhanced analytics
- Order tracking

### Phase 3: Mobile Apps Setup
Set up as separate projects:
- CustomerApp: React Native app for customers
- RiderApp: React Native app for delivery riders
- API integration with SharpSharp backend

## Files to Update

### Admin Dashboard
Replace logos in:
- `src/assets/img/brand/logo.png`
- `public/favicon.png`
- `public/apple-icon.png`

Replace text in:
- `src/components/Navbars/AdminNavbar.jsx`
- `src/components/Footers/AdminFooter.jsx`
- `src/index.js` (notification title)

### CustomerApp
Replace logos in:
- `assets/logo.png`
- `assets/icon.png`
- `assets/splash.png`

Update in `app.json`:
- `name`: "SharpSharp"
- `displayName`: "SharpSharp"
- `slug`: "sharpsharp"

### RiderApp
Replace logos in:
- `assets/icon.png`
- `assets/splash.png`
- `src/components/FdFullLogo/FdFullLogo.js`

Update in `app.json`:
- `name`: "SharpSharp Rider"
- `displayName`: "SharpSharp Rider"

## Next Steps

1. **Complete logo replacement** in all three modules
2. **Extract admin features** and adapt to Next.js
3. **Create API endpoints** for mobile apps
4. **Set up mobile apps** as separate projects
5. **Test integration** end-to-end

## Important Notes

⚠️ **Backend API**: Enatega uses a proprietary GraphQL backend. You'll need to:
- Create REST API endpoints in Next.js
- Adapt GraphQL queries to REST calls
- Update authentication to use NextAuth

⚠️ **Mobile Apps**: These are React Native apps that need:
- Separate project setup
- API endpoint configuration
- Build configuration for iOS/Android

## Commands to Run

### For Admin Dashboard:
```bash
cd "enatega-temp/Admin Dashboard"
npm install
npm start
```

### For CustomerApp:
```bash
cd "enatega-temp/CustomerApp"
npm install
expo start
```

### For RiderApp:
```bash
cd "enatega-temp/RiderApp"
npm install
expo start
```

## Support
For questions or issues, refer to:
- `ENATEGA_INTEGRATION_PLAN.md` - Detailed integration plan
- `INTEGRATION_STATUS.md` - Current status and progress



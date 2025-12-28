# Mobile Money Payment Integration

## Overview

The payment system has been updated to use Mobile Money instead of Stripe card payments. This is the primary payment method for Ghana-based customers.

## Payment Providers Supported

1. **MTN Mobile Money** - Most popular in Ghana
2. **Vodafone Cash** - Second most popular
3. **AirtelTigo Money** - Third option

## How It Works

1. Customer completes checkout with shipping information
2. Order is created with status `PENDING`
3. Customer is redirected to payment page
4. Customer selects mobile money provider and enters phone number
5. Payment request is sent (simulated for now)
6. Order status changes to `PROCESSING`
7. Customer approves payment on their mobile money app
8. Order is confirmed

## Database Schema Changes

The `Order` model now includes:
- `paymentMethod`: String (e.g., 'mobile_money', 'card')
- `mobileMoneyNumber`: String (customer's phone number)
- `mobileMoneyProvider`: String ('MTN', 'Vodafone', 'AirtelTigo')
- `stripePaymentId`: String? (kept for future card payments)

## Migration Required

Run this to update your database:

```bash
npx prisma db push
```

Or create a migration:
```bash
npx prisma migrate dev --name add_mobile_money_payment
```

## Future Integration

To integrate with actual mobile money APIs:

1. **MTN Mobile Money API**
   - Sign up at: https://momodeveloper.mtn.com/
   - Use their API to send payment requests
   - Set up webhooks for payment confirmation

2. **Vodafone Cash API**
   - Contact Vodafone Ghana for API access
   - Integrate their payment gateway

3. **AirtelTigo Money API**
   - Contact AirtelTigo for API documentation
   - Integrate their payment system

## Current Implementation

Currently, the system:
- ✅ Collects mobile money provider and phone number
- ✅ Validates phone number format (Ghana: 0XXXXXXXXX)
- ✅ Stores payment information in database
- ✅ Updates order status to PROCESSING
- ⏳ Simulates payment (needs real API integration)
- ⏳ Webhook for payment confirmation (needs implementation)

## Testing

1. Complete checkout
2. Select mobile money provider
3. Enter phone number (e.g., 0244123456)
4. Submit payment
5. Check order confirmation page

## Next Steps

1. Sign up for mobile money API access
2. Implement actual payment request sending
3. Set up webhook endpoints for payment confirmation
4. Update order status when payment is confirmed
5. Send confirmation emails



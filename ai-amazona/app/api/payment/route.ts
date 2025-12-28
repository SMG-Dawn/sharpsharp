import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import prisma from '@/lib/prisma'

export async function POST(req: Request) {
  try {
    const session = await auth()

    if (!session?.user) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const body = await req.json()
    const { orderId, paymentMethod, provider, phoneNumber } = body

    if (!orderId) {
      return new NextResponse('Order ID is required', { status: 400 })
    }

    // Get the order
    const order = await prisma.order.findUnique({
      where: {
        id: orderId,
        userId: session.user.id,
      },
    })

    if (!order) {
      return new NextResponse('Order not found', { status: 404 })
    }

    // If order is already paid, return error
    if (order.mobileMoneyNumber || order.stripePaymentId) {
      return new NextResponse('Order is already paid', { status: 400 })
    }

    // Validate mobile money payment
    if (paymentMethod === 'mobile_money') {
      if (!provider || !phoneNumber) {
        return new NextResponse(
          'Mobile money provider and phone number are required',
          { status: 400 }
        )
      }

      // Validate phone number format (Ghana mobile numbers)
      if (!/^0[0-9]{9}$/.test(phoneNumber)) {
        return new NextResponse('Invalid phone number format', { status: 400 })
      }

      // Update order with mobile money payment info
      await prisma.order.update({
        where: {
          id: order.id,
        },
        data: {
          paymentMethod: 'mobile_money',
          mobileMoneyProvider: provider,
          mobileMoneyNumber: phoneNumber,
          status: 'PROCESSING', // Move to processing while waiting for payment confirmation
        },
      })

      // In a real implementation, you would:
      // 1. Send payment request via mobile money API (MTN, Vodafone, etc.)
      // 2. Set up webhook to receive payment confirmation
      // 3. Update order status when payment is confirmed
      
      // For now, we'll simulate successful payment
      // TODO: Integrate with actual mobile money API
      return NextResponse.json({
        success: true,
        message: 'Payment request sent. Please approve on your mobile money app.',
        orderId: order.id,
      })
    }

    return new NextResponse('Invalid payment method', { status: 400 })
  } catch (error) {
    console.error('[PAYMENT_ERROR]', error)
    return new NextResponse('Internal error', { status: 500 })
  }
}

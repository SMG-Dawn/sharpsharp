import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { auth } from '@/auth'
import { Role, OrderStatus } from '@prisma/client'
import { sendShippingUpdateEmail } from '@/lib/email'

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()

    if (!session || session.user.role !== Role.ADMIN) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const { id } = await params
    const body = await request.json()
    const { status, trackingNumber } = body

    if (!status || !Object.values(OrderStatus).includes(status)) {
      return new NextResponse('Invalid status', { status: 400 })
    }

    // Get order with user info before updating
    const existingOrder = await prisma.order.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    })

    if (!existingOrder) {
      return new NextResponse('Order not found', { status: 404 })
    }

    // Update order status
    const order = await prisma.order.update({
      where: { id },
      data: { status },
    })

    // Send shipping update email for status changes that should notify customer
    if (
      status === 'PROCESSING' ||
      status === 'SHIPPED' ||
      status === 'DELIVERED'
    ) {
      sendShippingUpdateEmail({
        to: existingOrder.user.email,
        customerName: existingOrder.user.name || 'Customer',
        orderId: order.id,
        status: status as 'PROCESSING' | 'SHIPPED' | 'DELIVERED',
        trackingNumber: trackingNumber || undefined,
      }).catch((error) => {
        console.error('Failed to send shipping update email:', error)
        // Don't fail the request if email fails
      })
    }

    return NextResponse.json(order)
  } catch (error) {
    console.error('Error updating order:', error)
    return new NextResponse('Internal Server Error', { status: 500 })
  }
}


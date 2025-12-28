import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import prisma from '@/lib/prisma'

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()

    if (!session?.user || session.user.role !== 'ADMIN') {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const { id } = await params
    const body = await req.json()
    const { riderId } = body

    // Check if order exists
    const order = await prisma.order.findUnique({
      where: { id },
    })

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    // If riderId is provided, verify rider exists and is available
    if (riderId) {
      const rider = await prisma.rider.findUnique({
        where: { id: riderId },
      })

      if (!rider) {
        return NextResponse.json({ error: 'Rider not found' }, { status: 404 })
      }

      if (!rider.available) {
        return NextResponse.json(
          { error: 'Rider is not available' },
          { status: 400 }
        )
      }
    }

    // Update order with rider assignment
    const updatedOrder = await prisma.order.update({
      where: { id },
      data: {
        riderId: riderId || null,
      },
      include: {
        rider: {
          select: {
            id: true,
            name: true,
            phone: true,
          },
        },
      },
    })

    return NextResponse.json(updatedOrder)
  } catch (error) {
    console.error('[ASSIGN_RIDER]', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}



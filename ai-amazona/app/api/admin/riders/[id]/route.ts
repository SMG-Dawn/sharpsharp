import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import prisma from '@/lib/prisma'

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()

    if (!session?.user || session.user.role !== 'ADMIN') {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const { id } = await params

    const rider = await prisma.rider.findUnique({
      where: { id },
      include: {
        orders: {
          take: 10,
          orderBy: { createdAt: 'desc' },
          include: {
            user: {
              select: {
                name: true,
                email: true,
              },
            },
          },
        },
        _count: {
          select: { orders: true },
        },
      },
    })

    if (!rider) {
      return NextResponse.json({ error: 'Rider not found' }, { status: 404 })
    }

    return NextResponse.json(rider)
  } catch (error) {
    console.error('[RIDER_GET]', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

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
    const { name, phone, email, available } = body

    // Check if rider exists
    const existingRider = await prisma.rider.findUnique({
      where: { id },
    })

    if (!existingRider) {
      return NextResponse.json({ error: 'Rider not found' }, { status: 404 })
    }

    // Check if email is being changed and if it already exists
    if (email && email !== existingRider.email) {
      const emailExists = await prisma.rider.findUnique({
        where: { email },
      })
      if (emailExists) {
        return NextResponse.json(
          { error: 'Email already exists' },
          { status: 400 }
        )
      }
    }

    const rider = await prisma.rider.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(phone && { phone }),
        ...(email !== undefined && { email: email || null }),
        ...(available !== undefined && { available }),
      },
    })

    return NextResponse.json(rider)
  } catch (error) {
    console.error('[RIDER_PATCH]', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()

    if (!session?.user || session.user.role !== 'ADMIN') {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const { id } = await params

    // Check if rider has active orders
    const activeOrders = await prisma.order.count({
      where: {
        riderId: id,
        status: {
          in: ['PENDING', 'PROCESSING', 'SHIPPED'],
        },
      },
    })

    if (activeOrders > 0) {
      return NextResponse.json(
        {
          error: `Cannot delete rider with ${activeOrders} active order(s). Please reassign orders first.`,
        },
        { status: 400 }
      )
    }

    await prisma.rider.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[RIDER_DELETE]', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}



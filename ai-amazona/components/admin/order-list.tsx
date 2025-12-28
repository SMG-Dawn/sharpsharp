import { OrderTable } from '@/components/admin/order-table'
import prisma from '@/lib/prisma'
import { auth } from '@/auth'
import { Role } from '@prisma/client'
import { redirect } from 'next/navigation'

async function getOrders() {
  try {
    const session = await auth()

    if (!session || session.user.role !== Role.ADMIN) {
      redirect('/')
    }

    const orders = await prisma.order.findMany({
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
        items: {
          include: {
            product: {
              select: {
                name: true,
                images: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: 50,
    })

    return orders
  } catch (error) {
    console.error('Error fetching orders:', error)
    return []
  }
}

export async function OrderList() {
  const orders = await getOrders()

  return <OrderTable orders={orders} />
}



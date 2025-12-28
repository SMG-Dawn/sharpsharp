import { CustomerTable } from '@/components/admin/customer-table'
import prisma from '@/lib/prisma'
import { auth } from '@/auth'
import { Role } from '@prisma/client'
import { redirect } from 'next/navigation'

async function getCustomers() {
  try {
    const session = await auth()

    if (!session || session.user.role !== Role.ADMIN) {
      redirect('/')
    }

    const customers = await prisma.user.findMany({
      where: { role: Role.USER },
      include: {
        orders: {
          where: {
            status: 'DELIVERED',
          },
          select: {
            total: true,
          },
        },
        _count: {
          select: {
            orders: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return customers.map((customer) => ({
      id: customer.id,
      name: customer.name,
      email: customer.email,
      createdAt: customer.createdAt,
      totalRevenue: customer.orders.reduce((sum, order) => sum + order.total, 0),
      orderCount: customer._count.orders,
    }))
  } catch (error) {
    console.error('Error fetching customers:', error)
    return []
  }
}

export async function CustomerList() {
  const customers = await getCustomers()

  return <CustomerTable customers={customers} />
}



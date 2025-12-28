import { ProductTable } from '@/components/admin/product-table'
import prisma from '@/lib/prisma'
import { auth } from '@/auth'
import { Role } from '@prisma/client'
import { redirect } from 'next/navigation'

async function getProducts() {
  try {
    const session = await auth()

    if (!session || session.user.role !== Role.ADMIN) {
      redirect('/')
    }

    const products = await prisma.product.findMany({
      include: {
        category: true,
        orderItems: {
          select: {
            quantity: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return products.map((product) => ({
      ...product,
      totalSold: product.orderItems.reduce(
        (sum, item) => sum + item.quantity,
        0
      ),
    }))
  } catch (error) {
    console.error('Error fetching products:', error)
    return []
  }
}

export async function ProductList() {
  const products = await getProducts()

  return <ProductTable products={products} />
}



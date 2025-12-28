import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { TrendingUp, Package } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import prisma from '@/lib/prisma'
import Link from 'next/link'

async function getTopProducts() {
  try {
    // Get products with their order item counts and revenue
    const products = await prisma.product.findMany({
      include: {
        orderItems: {
          select: {
            quantity: true,
            price: true,
          },
        },
        category: true,
      },
    })

    // Calculate sales metrics for each product
    const productsWithMetrics = products.map((product) => {
      const totalSold = product.orderItems.reduce(
        (sum, item) => sum + item.quantity,
        0
      )
      const totalRevenue = product.orderItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      )

      return {
        ...product,
        totalSold,
        totalRevenue,
      }
    })

    // Sort by total sold (best sellers first)
    const topProducts = productsWithMetrics
      .sort((a, b) => b.totalSold - a.totalSold)
      .slice(0, 5)

    return topProducts
  } catch (error) {
    console.error('Error fetching top products:', error)
    return []
  }
}

export async function TopProducts() {
  const topProducts = await getTopProducts()

  if (topProducts.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className='flex items-center gap-2'>
            <TrendingUp className='h-5 w-5' />
            Top Products
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className='text-center py-8 text-muted-foreground'>
            <Package className='h-12 w-12 mx-auto mb-2 opacity-50' />
            <p>No sales data available yet</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className='flex items-center gap-2'>
          <TrendingUp className='h-5 w-5' />
          Top Products
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className='space-y-4'>
          {topProducts.map((product, index) => (
            <div
              key={product.id}
              className='flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors'
            >
              <div className='flex items-center gap-3 flex-1'>
                <div className='flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold'>
                  {index + 1}
                </div>
                <div className='flex-1'>
                  <div className='flex items-center gap-2'>
                    <h4 className='font-medium'>{product.name}</h4>
                    <Badge
                      variant={product.stock > 0 ? 'default' : 'destructive'}
                    >
                      {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                    </Badge>
                  </div>
                  <p className='text-sm text-muted-foreground'>
                    {product.category.name}
                  </p>
                </div>
              </div>
              <div className='text-right'>
                <div className='font-semibold'>{product.totalSold} sold</div>
                <div className='text-sm text-muted-foreground'>
                  {formatCurrency(product.totalRevenue)} revenue
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className='mt-4 pt-4 border-t'>
          <Link href='/admin/products'>
            <Button variant='ghost' className='w-full'>
              View All Products
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}


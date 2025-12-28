import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { AlertTriangle, Package } from 'lucide-react'
import prisma from '@/lib/prisma'
import Link from 'next/link'

const LOW_STOCK_THRESHOLD = 10

async function getLowStockProducts() {
  try {
    const products = await prisma.product.findMany({
      where: {
        stock: {
          lte: LOW_STOCK_THRESHOLD,
        },
      },
      include: {
        category: true,
      },
      orderBy: {
        stock: 'asc',
      },
      take: 10,
    })

    return products
  } catch (error) {
    console.error('Error fetching low stock products:', error)
    return []
  }
}

export async function LowStockAlerts() {
  const lowStockProducts = await getLowStockProducts()

  if (lowStockProducts.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className='flex items-center gap-2'>
            <Package className='h-5 w-5' />
            Low Stock Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className='text-center py-8 text-muted-foreground'>
            <Package className='h-12 w-12 mx-auto mb-2 opacity-50' />
            <p>All products are well stocked!</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className='flex items-center gap-2'>
          <AlertTriangle className='h-5 w-5 text-destructive' />
          Low Stock Alerts
          <Badge variant='destructive' className='ml-auto'>
            {lowStockProducts.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className='space-y-3'>
          {lowStockProducts.map((product) => (
            <div
              key={product.id}
              className='flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors'
            >
              <div className='flex-1'>
                <div className='flex items-center gap-2'>
                  <h4 className='font-medium'>{product.name}</h4>
                  <Badge
                    variant={product.stock === 0 ? 'destructive' : 'secondary'}
                  >
                    {product.stock} left
                  </Badge>
                </div>
                <p className='text-sm text-muted-foreground'>
                  {product.category.name}
                </p>
              </div>
              <Link href={`/admin/products/${product.id}/edit`}>
                <Button variant='outline' size='sm'>
                  Restock
                </Button>
              </Link>
            </div>
          ))}
        </div>
        {lowStockProducts.length >= 10 && (
          <div className='mt-4 pt-4 border-t'>
            <Link href='/admin/products?filter=low_stock'>
              <Button variant='ghost' className='w-full'>
                View All Low Stock Products
              </Button>
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  )
}



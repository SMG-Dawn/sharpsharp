import { redirect, notFound } from 'next/navigation'
import { auth } from '@/auth'
import prisma from '@/lib/prisma'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatCurrency } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

type tParams = Promise<{ id: string }>

interface CustomerDetailPageProps {
  params: tParams
}

export default async function CustomerDetailPage({
  params,
}: CustomerDetailPageProps) {
  const session = await auth()

  if (!session?.user || session.user.role !== 'ADMIN') {
    redirect('/')
  }

  const { id } = await params

  const customer = await prisma.user.findUnique({
    where: { id },
    include: {
      orders: {
        include: {
          items: {
            include: {
              product: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      },
      addresses: {
        orderBy: {
          isDefault: 'desc',
        },
      },
      _count: {
        select: {
          orders: true,
          reviews: true,
        },
      },
    },
  })

  if (!customer) {
    notFound()
  }

  const totalRevenue = customer.orders
    .filter((order) => order.status === 'DELIVERED')
    .reduce((sum, order) => sum + order.total, 0)

  const totalOrders = customer.orders.length
  const deliveredOrders = customer.orders.filter(
    (order) => order.status === 'DELIVERED'
  ).length

  return (
    <div className='space-y-8'>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-4'>
          <Link href='/admin/customers'>
            <Button variant='ghost' size='icon'>
              <ArrowLeft className='h-4 w-4' />
            </Button>
          </Link>
          <div>
            <h2 className='text-3xl font-bold tracking-tight'>
              {customer.name || 'Anonymous Customer'}
            </h2>
            <p className='text-muted-foreground'>{customer.email}</p>
          </div>
        </div>
        <Badge variant={customer.role === 'ADMIN' ? 'default' : 'secondary'}>
          {customer.role}
        </Badge>
      </div>

      {/* Customer Stats */}
      <div className='grid grid-cols-1 md:grid-cols-4 gap-4'>
        <Card>
          <CardHeader className='pb-2'>
            <CardTitle className='text-sm font-medium text-muted-foreground'>
              Total Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>{totalOrders}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className='pb-2'>
            <CardTitle className='text-sm font-medium text-muted-foreground'>
              Delivered Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>{deliveredOrders}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className='pb-2'>
            <CardTitle className='text-sm font-medium text-muted-foreground'>
              Total Revenue
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>{formatCurrency(totalRevenue)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className='pb-2'>
            <CardTitle className='text-sm font-medium text-muted-foreground'>
              Reviews
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>{customer._count.reviews}</div>
          </CardContent>
        </Card>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        {/* Order History */}
        <Card>
          <CardHeader>
            <CardTitle>Order History</CardTitle>
          </CardHeader>
          <CardContent>
            {customer.orders.length === 0 ? (
              <p className='text-muted-foreground text-center py-8'>
                No orders yet
              </p>
            ) : (
              <div className='space-y-4'>
                {customer.orders.slice(0, 5).map((order) => (
                  <div
                    key={order.id}
                    className='flex items-center justify-between p-4 border rounded-lg'
                  >
                    <div>
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className='font-medium hover:underline'
                      >
                        Order #{order.id.slice(-8)}
                      </Link>
                      <p className='text-sm text-muted-foreground'>
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className='text-right'>
                      <p className='font-semibold'>
                        {formatCurrency(order.total)}
                      </p>
                      <Badge
                        variant={
                          order.status === 'DELIVERED'
                            ? 'default'
                            : order.status === 'CANCELLED'
                              ? 'destructive'
                              : 'secondary'
                        }
                        className='mt-1'
                      >
                        {order.status}
                      </Badge>
                    </div>
                  </div>
                ))}
                {customer.orders.length > 5 && (
                  <Link href={`/admin/orders?userId=${customer.id}`}>
                    <Button variant='outline' className='w-full'>
                      View All Orders ({customer.orders.length})
                    </Button>
                  </Link>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Addresses */}
        <Card>
          <CardHeader>
            <CardTitle>Saved Addresses</CardTitle>
          </CardHeader>
          <CardContent>
            {customer.addresses.length === 0 ? (
              <p className='text-muted-foreground text-center py-8'>
                No saved addresses
              </p>
            ) : (
              <div className='space-y-4'>
                {customer.addresses.map((address) => (
                  <div
                    key={address.id}
                    className='p-4 border rounded-lg space-y-1'
                  >
                    {address.isDefault && (
                      <Badge variant='secondary' className='mb-2'>
                        Default
                      </Badge>
                    )}
                    <p className='font-medium'>{address.street}</p>
                    <p className='text-sm text-muted-foreground'>
                      {address.city}, {address.state} {address.postalCode}
                    </p>
                    <p className='text-sm text-muted-foreground'>
                      {address.country}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


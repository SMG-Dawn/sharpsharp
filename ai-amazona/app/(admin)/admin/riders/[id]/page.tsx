import { redirect, notFound } from 'next/navigation'
import { auth } from '@/auth'
import prisma from '@/lib/prisma'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Package, Phone, Mail } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

type tParams = Promise<{ id: string }>

interface RiderDetailPageProps {
  params: tParams
}

export default async function RiderDetailPage({
  params,
}: RiderDetailPageProps) {
  const session = await auth()

  if (!session?.user || session.user.role !== 'ADMIN') {
    redirect('/')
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
    notFound()
  }

  const totalRevenue = rider.orders
    .filter((order) => order.status === 'DELIVERED')
    .reduce((sum, order) => sum + order.total, 0)

  const deliveredOrders = rider.orders.filter(
    (order) => order.status === 'DELIVERED'
  ).length

  return (
    <div className='space-y-8'>
      <div>
        <h2 className='text-3xl font-bold tracking-tight'>{rider.name}</h2>
        <p className='text-muted-foreground'>Rider Details</p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        <Card>
          <CardHeader>
            <CardTitle className='flex items-center gap-2'>
              <Package className='h-5 w-5' />
              Total Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-3xl font-bold'>{rider._count.orders}</p>
            <p className='text-sm text-muted-foreground'>
              {deliveredOrders} delivered
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-3xl font-bold'>{formatCurrency(totalRevenue)}</p>
            <p className='text-sm text-muted-foreground'>From delivered orders</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Status</CardTitle>
          </CardHeader>
          <CardContent>
            <Badge variant={rider.available ? 'default' : 'secondary'}>
              {rider.available ? 'Available' : 'Unavailable'}
            </Badge>
          </CardContent>
        </Card>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='flex items-center gap-3'>
              <Phone className='h-5 w-5 text-muted-foreground' />
              <div>
                <p className='text-sm text-muted-foreground'>Phone</p>
                <p className='font-medium'>{rider.phone}</p>
              </div>
            </div>
            {rider.email && (
              <div className='flex items-center gap-3'>
                <Mail className='h-5 w-5 text-muted-foreground' />
                <div>
                  <p className='text-sm text-muted-foreground'>Email</p>
                  <p className='font-medium'>{rider.email}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            {rider.orders.length === 0 ? (
              <p className='text-sm text-muted-foreground'>
                No orders assigned yet
              </p>
            ) : (
              <div className='space-y-3'>
                {rider.orders.map((order) => (
                  <div
                    key={order.id}
                    className='flex items-center justify-between p-3 border rounded-lg'
                  >
                    <div>
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className='font-medium hover:underline'
                      >
                        Order #{order.id.slice(-8)}
                      </Link>
                      <p className='text-sm text-muted-foreground'>
                        {order.user.name || 'Anonymous'}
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
                {rider._count.orders > 10 && (
                  <Link href={`/admin/orders?riderId=${rider.id}`}>
                    <Button variant='outline' className='w-full'>
                      View All Orders ({rider._count.orders})
                    </Button>
                  </Link>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


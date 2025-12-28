import { redirect, notFound } from 'next/navigation'
import { auth } from '@/auth'
import prisma from '@/lib/prisma'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrency, parseImages } from '@/lib/utils'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { OrderStatusUpdate } from '@/components/admin/order-status-update'
import { RiderAssignment } from '@/components/admin/rider-assignment'

type tParams = Promise<{ id: string }>

interface OrderDetailPageProps {
  params: tParams
}

export default async function OrderDetailPage({
  params,
}: OrderDetailPageProps) {
  const session = await auth()

  if (!session?.user || session.user.role !== 'ADMIN') {
    redirect('/')
  }

  const { id } = await params

  const order = await prisma.order.findUnique({
    where: { id },
      include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      items: {
        include: {
          product: {
            include: {
              category: true,
            },
          },
        },
      },
      shippingAddress: true,
      rider: {
        select: {
          id: true,
          name: true,
          phone: true,
          email: true,
        },
      },
    },
  })

  if (!order) {
    notFound()
  }

  return (
    <div className='space-y-8'>
      <div className='flex items-center justify-between'>
        <div>
          <div className='flex items-center gap-4'>
            <Link href='/admin/orders'>
              <Button variant='ghost' size='icon'>
                <ArrowLeft className='h-4 w-4' />
              </Button>
            </Link>
            <div>
              <h2 className='text-3xl font-bold tracking-tight'>
                Order #{order.id.slice(-8)}
              </h2>
              <p className='text-muted-foreground'>
                Placed on {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
        <OrderStatusUpdate orderId={order.id} currentStatus={order.status} />
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
        {/* Order Items */}
        <Card>
          <CardHeader>
            <CardTitle>Order Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='space-y-4'>
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className='flex items-center gap-4 p-4 border rounded-lg'
                >
                  <Image
                    src={parseImages(item.product.images)[0]}
                    alt={item.product.name}
                    width={80}
                    height={80}
                    className='rounded-md object-cover'
                  />
                  <div className='flex-1'>
                    <h4 className='font-medium'>{item.product.name}</h4>
                    <p className='text-sm text-muted-foreground'>
                      {item.product.category.name}
                    </p>
                    <p className='text-sm text-muted-foreground'>
                      Quantity: {item.quantity} × {formatCurrency(item.price)}
                    </p>
                  </div>
                  <div className='text-right'>
                    <p className='font-semibold'>
                      {formatCurrency(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className='mt-6 pt-6 border-t'>
              <div className='flex justify-between items-center'>
                <span className='text-lg font-semibold'>Total</span>
                <span className='text-2xl font-bold'>
                  {formatCurrency(order.total)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Customer & Shipping Info */}
        <div className='space-y-6'>
          <Card>
            <CardHeader>
              <CardTitle>Customer Information</CardTitle>
            </CardHeader>
            <CardContent className='space-y-2'>
              <div>
                <p className='text-sm text-muted-foreground'>Name</p>
                <p className='font-medium'>
                  {order.user.name || 'Anonymous'}
                </p>
              </div>
              <div>
                <p className='text-sm text-muted-foreground'>Email</p>
                <p className='font-medium'>{order.user.email}</p>
              </div>
              <div>
                <Link href={`/admin/customers/${order.user.id}`}>
                  <Button variant='outline' size='sm' className='mt-4'>
                    View Customer Profile
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Shipping Address</CardTitle>
            </CardHeader>
            <CardContent className='space-y-2'>
              <p className='font-medium'>{order.shippingAddress.street}</p>
              <p className='text-muted-foreground'>
                {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
                {order.shippingAddress.postalCode}
              </p>
              <p className='text-muted-foreground'>
                {order.shippingAddress.country}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment Information</CardTitle>
            </CardHeader>
            <CardContent className='space-y-2'>
              <div>
                <p className='text-sm text-muted-foreground'>Payment Method</p>
                <p className='font-medium capitalize'>
                  {order.paymentMethod?.replace('_', ' ') || 'N/A'}
                </p>
              </div>
              {order.mobileMoneyNumber && (
                <>
                  <div>
                    <p className='text-sm text-muted-foreground'>
                      Mobile Money Provider
                    </p>
                    <p className='font-medium'>{order.mobileMoneyProvider}</p>
                  </div>
                  <div>
                    <p className='text-sm text-muted-foreground'>
                      Phone Number
                    </p>
                    <p className='font-medium'>{order.mobileMoneyNumber}</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Rider Assignment */}
          <RiderAssignment
            orderId={order.id}
            currentRiderId={order.riderId || null}
            onUpdate={() => {
              window.location.reload()
            }}
          />
        </div>
      </div>
    </div>
  )
}


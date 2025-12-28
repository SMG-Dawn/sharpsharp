import { redirect } from 'next/navigation'
import { auth } from '@/auth'
import prisma from '@/lib/prisma'
import { formatPrice } from '@/lib/utils'
import { CheckCircle } from 'lucide-react'
import { Order, OrderItem, Product, Address } from '@prisma/client'

type OrderParams = Promise<{ id: string }>

interface PageProps {
  params: OrderParams
}

interface OrderWithRelations extends Order {
  items: (OrderItem & {
    product: Product
  })[]
  shippingAddress: Address
}

export default async function OrderConfirmationPage({ params }: PageProps) {
  const { id } = await params
  const session = await auth()

  if (!session?.user) {
    redirect('/api/auth/signin')
  }

  const order = (await prisma.order.findUnique({
    where: {
      id: id,
      userId: session.user.id,
    },
    include: {
      items: {
        include: {
          product: true,
        },
      },
      shippingAddress: true,
    },
  })) as OrderWithRelations | null

  if (!order) {
    redirect('/')
  }

  return (
    <div className='min-h-[calc(100vh-4rem)] flex items-center justify-center py-10 px-4'>
      <div className='w-full max-w-2xl'>
        <div className='rounded-lg border p-8 space-y-6 bg-white shadow-sm'>
          <div className='flex items-center space-x-4'>
            <CheckCircle className='h-8 w-8 text-green-500' />
            <div>
              <h1 className='text-2xl font-bold'>Order Confirmed!</h1>
              <p className='text-gray-500'>Order #{id}</p>
            </div>
          </div>

          <div className='space-y-4'>
            <h2 className='text-lg font-semibold'>Order Summary</h2>
            <div className='divide-y'>
              {order.items.map((item) => (
                <div key={item.id} className='flex justify-between py-4'>
                  <div>
                    <p className='font-medium'>{item.product.name}</p>
                    <p className='text-sm text-gray-500'>
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <p className='font-medium'>
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className='space-y-2'>
            {(() => {
              // Calculate breakdown from items
              const subtotal = order.items.reduce(
                (sum, item) => sum + item.price * item.quantity,
                0
              )
              const shipping = 10
              const tax = subtotal * 0.1
              const calculatedTotal = subtotal + shipping + tax

              return (
                <>
                  <div className='flex justify-between'>
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className='flex justify-between'>
                    <span>Shipping</span>
                    <span>{formatPrice(shipping)}</span>
                  </div>
                  <div className='flex justify-between'>
                    <span>Tax (10%)</span>
                    <span>{formatPrice(tax)}</span>
                  </div>
                  <div className='flex justify-between font-bold'>
                    <span>Total</span>
                    <span>{formatPrice(order.total || calculatedTotal)}</span>
                  </div>
                </>
              )
            })()}
          </div>

          <div className='space-y-2'>
            <h2 className='text-lg font-semibold'>Payment Information</h2>
            <div className='text-gray-500'>
              {order.paymentMethod === 'mobile_money' ? (
                <div>
                  <p className='font-medium text-gray-700'>
                    Payment Method: Mobile Money
                  </p>
                  {order.mobileMoneyProvider && (
                    <p>Provider: {order.mobileMoneyProvider}</p>
                  )}
                  {order.mobileMoneyNumber && (
                    <p>Phone Number: {order.mobileMoneyNumber}</p>
                  )}
                  <p className='text-sm mt-2 text-blue-600'>
                    Payment request sent. Please approve on your mobile money app.
                  </p>
                </div>
              ) : (
                <p>Payment Method: {order.paymentMethod || 'Not specified'}</p>
              )}
            </div>
          </div>

          <div className='space-y-2'>
            <h2 className='text-lg font-semibold'>Shipping Address</h2>
            <div className='text-gray-500'>
              {order.shippingAddress.street}
              <br />
              {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
              {order.shippingAddress.postalCode}
              <br />
              {order.shippingAddress.country}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

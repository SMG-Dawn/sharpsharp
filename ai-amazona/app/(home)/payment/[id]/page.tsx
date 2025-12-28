import { redirect } from 'next/navigation'
import { auth } from '@/auth'
import prisma from '@/lib/prisma'
import { PaymentForm } from '@/components/checkout/payment-form'
import { OrderSummaryFromOrder } from '@/components/checkout/order-summary-from-order'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

type tParams = Promise<{ id: string }>

interface PageProps {
  params: tParams
}

export default async function PaymentPage({ params }: PageProps) {
  const session = await auth()
  const { id } = await params

  if (!session?.user) {
    redirect('/api/auth/signin?callbackUrl=/payment/' + id)
  }

  const order = await prisma.order.findUnique({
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
  })

  if (!order) {
    redirect('/')
  }

  // If order is already paid, redirect to confirmation
  if (order.mobileMoneyNumber || order.stripePaymentId) {
    redirect(`/order-confirmation/${order.id}`)
  }

  // Use order.total directly (it already includes everything)
  const orderTotal = order.total

  return (
    <div className='container max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold tracking-tight'>Payment</h1>
        <p className='text-muted-foreground mt-2'>
          Complete your payment using mobile money
        </p>
      </div>
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
        <div className='lg:col-span-2'>
          <Card>
            <CardHeader>
              <CardTitle>Payment Information</CardTitle>
            </CardHeader>
            <CardContent>
              <PaymentForm orderId={id} orderTotal={orderTotal} />
            </CardContent>
          </Card>
        </div>

        <div className='lg:col-span-1'>
          <Card className='sticky top-4'>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <OrderSummaryFromOrder order={order} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

import { redirect } from 'next/navigation'
import { ShippingForm } from '@/components/checkout/shipping-form'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { auth } from '@/auth'
import { OrderSummary } from '@/components/checkout/order-summary'

export default async function CheckoutPage() {
  const session = await auth()

  if (!session?.user) {
    redirect('/api/auth/signin?callbackUrl=/checkout')
  }

  // Note: Cart validation is handled in ShippingForm component
  // This ensures the cart is checked on the client side where it's stored

  return (
    <div className='container max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold tracking-tight'>Checkout</h1>
        <p className='text-muted-foreground mt-2'>
          Complete your order by providing shipping information
        </p>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
        {/* Shipping Information - Takes 2 columns on large screens */}
        <div className='lg:col-span-2'>
          <Card>
            <CardHeader>
              <CardTitle>Shipping Information</CardTitle>
              <CardDescription>
                Enter your delivery address details
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ShippingForm />
            </CardContent>
          </Card>
        </div>

        {/* Order Summary - Takes 1 column on large screens */}
        <div className='lg:col-span-1'>
          <Card className='sticky top-4'>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <OrderSummary />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

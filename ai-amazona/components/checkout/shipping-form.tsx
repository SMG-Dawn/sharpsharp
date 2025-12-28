'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { useCart } from '@/store/use-cart'
import { useToast } from '@/hooks/use-toast'
import Link from 'next/link'
import { Loader2 } from 'lucide-react'
import { useSession } from 'next-auth/react'

const shippingFormSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Full name must be at least 2 characters')
    .max(100, 'Full name must be less than 100 characters'),
  email: z.string().email('Invalid email address'),
  address: z
    .string()
    .min(5, 'Address must be at least 5 characters')
    .max(200, 'Address must be less than 200 characters'),
  city: z
    .string()
    .min(2, 'City must be at least 2 characters')
    .max(100, 'City must be less than 100 characters'),
  state: z
    .string()
    .min(2, 'State must be at least 2 characters')
    .max(100, 'State must be less than 100 characters'),
  zipCode: z
    .string()
    .min(5, 'ZIP code must be at least 5 characters')
    .max(20, 'ZIP code must be less than 20 characters'),
  country: z.string().min(2, 'Country must be at least 2 characters'),
})

type ShippingFormValues = z.infer<typeof shippingFormSchema>

export function ShippingForm() {
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const cart = useCart()
  const { toast } = useToast()
  const { data: session, status: sessionStatus } = useSession()

  const form = useForm<ShippingFormValues>({
    resolver: zodResolver(shippingFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'Ghana', // Default to Ghana
    },
  })

  // Pre-fill form with user session data when available
  useEffect(() => {
    if (sessionStatus === 'authenticated' && session?.user) {
      form.reset({
        fullName: session.user.name || '',
        email: session.user.email || '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'Ghana',
      })
    }
  }, [session, sessionStatus, form])

  // Check if cart is empty - must be after hooks
  if (cart.items.length === 0) {
    return (
      <div className='text-center py-8'>
        <p className='text-muted-foreground mb-4'>Your cart is empty</p>
        <Button asChild>
          <Link href='/products'>Continue Shopping</Link>
        </Button>
      </div>
    )
  }

  // Show loading state while checking session
  if (sessionStatus !== 'authenticated' && sessionStatus !== 'unauthenticated') {
    return (
      <div className='flex items-center justify-center py-8'>
        <Loader2 className='h-6 w-6 animate-spin text-muted-foreground' />
      </div>
    )
  }

  async function onSubmit(data: ShippingFormValues) {
    try {
      setLoading(true)

      const subtotal = cart.items.reduce((total, item) => {
        return total + item.price * item.quantity
      }, 0)

      const shipping = 10 // Fixed shipping cost
      const tax = subtotal * 0.1 // 10% tax
      const total = subtotal + shipping + tax

      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: cart.items.map((item) => ({
            productId: item.productId,
            id: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
          shippingInfo: {
            address: data.address,
            city: data.city,
            state: data.state,
            zipCode: data.zipCode,
            country: data.country,
          },
          subtotal,
          tax,
          shipping,
          total,
        }),
      })

      if (!response.ok) {
        let errorMessage = 'Failed to create order'
        try {
          const errorData = await response.json()
          errorMessage = errorData.message || errorData.error || errorMessage
        } catch {
          const errorText = await response.text()
          errorMessage = errorText || errorMessage
        }
        throw new Error(errorMessage)
      }

      const responseData = await response.json()
      const { orderId } = responseData

      if (!orderId) {
        throw new Error('Order ID not received from server')
      }

      // Clear cart after successful order creation
      cart.clearCart()

      // Show success message
      toast({
        title: 'Order Created',
        description: 'Redirecting to payment...',
      })

      // Redirect to payment page (mobile money)
      router.push(`/payment/${orderId}`)
    } catch (error) {
      console.error('[SHIPPING_FORM]', error)
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      toast({
        variant: 'destructive',
        title: 'Error',
        description: errorMessage,
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
        <FormField
          control={form.control}
          name='fullName'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name *</FormLabel>
              <FormControl>
                <Input
                  placeholder='John Doe'
                  {...field}
                  disabled={loading}
                  autoComplete='name'
                />
              </FormControl>
              <FormDescription>
                Enter your full name as it appears on your ID
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name='email'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email *</FormLabel>
              <FormControl>
                <Input
                  placeholder='john@example.com'
                  type='email'
                  {...field}
                  disabled={loading}
                  autoComplete='email'
                />
              </FormControl>
              <FormDescription>
                We&apos;ll send order updates to this email
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name='address'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Street Address *</FormLabel>
              <FormControl>
                <Input
                  placeholder='123 Main Street, House Number'
                  {...field}
                  disabled={loading}
                  autoComplete='street-address'
                />
              </FormControl>
              <FormDescription>
                Enter your complete street address
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
          <FormField
            control={form.control}
            name='city'
            render={({ field }) => (
              <FormItem>
                <FormLabel>City *</FormLabel>
                <FormControl>
                  <Input
                    placeholder='Accra'
                    {...field}
                    disabled={loading}
                    autoComplete='address-level2'
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='state'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Region/State *</FormLabel>
                <FormControl>
                  <Input
                    placeholder='Greater Accra'
                    {...field}
                    disabled={loading}
                    autoComplete='address-level1'
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
          <FormField
            control={form.control}
            name='zipCode'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Postal/ZIP Code *</FormLabel>
                <FormControl>
                  <Input
                    placeholder='GA-123-4567'
                    {...field}
                    disabled={loading}
                    autoComplete='postal-code'
                  />
                </FormControl>
                <FormDescription>
                  Enter your postal or ZIP code
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='country'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Country *</FormLabel>
                <FormControl>
                  <Input
                    placeholder='Ghana'
                    {...field}
                    disabled={loading}
                    autoComplete='country-name'
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button
          type='submit'
          className='w-full'
          disabled={loading || sessionStatus !== 'authenticated'}
          size='lg'
        >
          {loading ? (
            <>
              <Loader2 className='mr-2 h-4 w-4 animate-spin' />
              Creating Order...
            </>
          ) : (
            'Continue to Payment'
          )}
        </Button>
        <p className='text-xs text-center text-muted-foreground mt-2'>
          * Required fields
        </p>
      </form>
    </Form>
  )
}

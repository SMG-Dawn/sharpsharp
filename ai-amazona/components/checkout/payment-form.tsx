'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { useToast } from '@/hooks/use-toast'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Smartphone, CheckCircle2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const mobileMoneySchema = z.object({
  provider: z.enum(['MTN', 'Vodafone', 'AirtelTigo'], {
    required_error: 'Please select a mobile money provider',
  }),
  phoneNumber: z
    .string()
    .min(10, 'Phone number must be at least 10 digits')
    .max(10, 'Phone number must be 10 digits')
    .regex(/^0[0-9]{9}$/, 'Phone number must start with 0 and be 10 digits'),
})

type MobileMoneyFormValues = z.infer<typeof mobileMoneySchema>

interface PaymentFormProps {
  orderId: string
  orderTotal: number
}

export function PaymentForm({ orderId, orderTotal }: PaymentFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [paymentSubmitted, setPaymentSubmitted] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const form = useForm<MobileMoneyFormValues>({
    resolver: zodResolver(mobileMoneySchema),
    defaultValues: {
      provider: undefined,
      phoneNumber: '',
    },
  })

  const handleSubmit = async (data: MobileMoneyFormValues) => {
    setIsLoading(true)

    try {
      const response = await fetch('/api/payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          orderId,
          paymentMethod: 'mobile_money',
          provider: data.provider,
          phoneNumber: data.phoneNumber,
        }),
      })

      if (!response.ok) {
        let errorMessage = 'Payment failed'
        try {
          const errorData = await response.json()
          errorMessage = errorData.message || errorData.error || errorMessage
        } catch {
          const errorText = await response.text()
          errorMessage = errorText || errorMessage
        }
        throw new Error(errorMessage)
      }

      await response.json()

      setPaymentSubmitted(true)

      toast({
        title: 'Payment Instructions Sent',
        description: `Payment instructions have been sent to ${data.phoneNumber}. Please complete the payment on your mobile money app.`,
      })

      // Redirect to order confirmation after a short delay
      setTimeout(() => {
        router.push(`/order-confirmation/${orderId}`)
      }, 2000)
    } catch (error) {
      console.error('[PAYMENT_ERROR]', error)
      toast({
        title: 'Error',
        description:
          error instanceof Error ? error.message : 'Payment failed. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (paymentSubmitted) {
    return (
      <Card>
        <CardContent className='pt-6'>
          <div className='text-center space-y-4'>
            <CheckCircle2 className='h-16 w-16 mx-auto text-green-500' />
            <div>
              <h3 className='text-lg font-semibold'>Payment Instructions Sent</h3>
              <p className='text-sm text-muted-foreground mt-2'>
                Please check your mobile money app and complete the payment.
                You will be redirected shortly...
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardContent className='pt-6'>
        <div className='space-y-6'>
          <div className='flex items-center gap-2 mb-4'>
            <Smartphone className='h-5 w-5' />
            <h3 className='text-lg font-semibold'>Mobile Money Payment</h3>
          </div>

          <div className='p-4 bg-muted rounded-lg'>
            <div className='flex justify-between items-center'>
              <span className='text-sm text-muted-foreground'>Total Amount</span>
              <span className='text-xl font-bold'>
                {new Intl.NumberFormat('en-GH', {
                  style: 'currency',
                  currency: 'GHS',
                }).format(orderTotal)}
              </span>
            </div>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} className='space-y-4'>
              <FormField
                control={form.control}
                name='provider'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mobile Money Provider</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder='Select provider' />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value='MTN'>MTN Mobile Money</SelectItem>
                        <SelectItem value='Vodafone'>Vodafone Cash</SelectItem>
                        <SelectItem value='AirtelTigo'>AirtelTigo Money</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name='phoneNumber'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <Input
                        placeholder='0244123456'
                        type='tel'
                        maxLength={10}
                        {...field}
                        onChange={(e) => {
                          // Only allow numbers
                          const value = e.target.value.replace(/\D/g, '')
                          field.onChange(value)
                        }}
                      />
                    </FormControl>
                    <p className='text-xs text-muted-foreground'>
                      Enter your 10-digit mobile money number (e.g., 0244123456)
                    </p>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className='p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800'>
                <p className='text-sm text-blue-900 dark:text-blue-100'>
                  <strong>How it works:</strong>
                </p>
                <ul className='text-xs text-blue-800 dark:text-blue-200 mt-2 space-y-1 list-disc list-inside'>
                  <li>Enter your mobile money number</li>
                  <li>You will receive a payment request on your phone</li>
                  <li>Approve the payment on your mobile money app</li>
                  <li>Your order will be confirmed automatically</li>
                </ul>
              </div>

              <Button type='submit' className='w-full' disabled={isLoading}>
                {isLoading ? 'Processing...' : 'Send Payment Request'}
              </Button>
            </form>
          </Form>
        </div>
      </CardContent>
    </Card>
  )
}

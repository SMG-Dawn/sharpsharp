'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'
import { Loader2 } from 'lucide-react'

const riderFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z
    .string()
    .min(10, 'Phone number must be at least 10 digits')
    .regex(/^0[0-9]{9}$/, 'Phone number must start with 0 and be 10 digits'),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  available: z.boolean(),
})

type RiderFormValues = z.infer<typeof riderFormSchema>

interface RiderFormProps {
  rider?: {
    id: string
    name: string
    phone: string
    email: string | null
    available: boolean
  }
}

export function RiderForm({ rider }: RiderFormProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)

  const form = useForm<RiderFormValues>({
    resolver: zodResolver(riderFormSchema),
    defaultValues: {
      name: rider?.name || '',
      phone: rider?.phone || '',
      email: rider?.email || '',
      available: rider?.available ?? true,
    },
  })

  const onSubmit = async (data: RiderFormValues) => {
    try {
      setLoading(true)

      const url = rider
        ? `/api/admin/riders/${rider.id}`
        : '/api/admin/riders'
      const method = rider ? 'PATCH' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          email: data.email || null,
          available: data.available,
        }),
      })

      if (response.ok) {
        toast({
          title: 'Success',
          description: rider
            ? 'Rider updated successfully'
            : 'Rider created successfully',
        })
        router.push('/admin/riders')
        router.refresh()
      } else {
        const error = await response.json()
        toast({
          variant: 'destructive',
          title: 'Error',
          description: error.error || 'Failed to save rider',
        })
      }
    } catch (error) {
      console.error('Error saving rider:', error)
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to save rider',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
        <FormField
          control={form.control}
          name='name'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name *</FormLabel>
              <FormControl>
                <Input placeholder='John Doe' {...field} disabled={loading} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name='phone'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone Number *</FormLabel>
              <FormControl>
                <Input
                  placeholder='0244123456'
                  type='tel'
                  maxLength={10}
                  {...field}
                  disabled={loading}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '')
                    field.onChange(value)
                  }}
                />
              </FormControl>
              <FormDescription>
                Enter 10-digit Ghana phone number (e.g., 0244123456)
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
              <FormLabel>Email (Optional)</FormLabel>
              <FormControl>
                <Input
                  placeholder='rider@example.com'
                  type='email'
                  {...field}
                  disabled={loading}
                />
              </FormControl>
              <FormDescription>
                Email address for rider notifications
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name='available'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Availability Status</FormLabel>
              <Select
                onValueChange={(value) => field.onChange(value === 'true')}
                defaultValue={field.value ? 'true' : 'false'}
                disabled={loading}
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value='true'>Available</SelectItem>
                  <SelectItem value='false'>Unavailable</SelectItem>
                </SelectContent>
              </Select>
              <FormDescription>
                Set rider availability for order assignments
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className='flex gap-4'>
          <Button type='submit' disabled={loading} className='flex-1'>
            {loading ? (
              <>
                <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                Saving...
              </>
            ) : rider ? (
              'Update Rider'
            ) : (
              'Create Rider'
            )}
          </Button>
          <Button
            type='button'
            variant='outline'
            onClick={() => router.back()}
            disabled={loading}
          >
            Cancel
          </Button>
        </div>
      </form>
    </Form>
  )
}



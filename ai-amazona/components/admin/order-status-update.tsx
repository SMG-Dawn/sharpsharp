'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { OrderStatus } from '@prisma/client'
import { useToast } from '@/hooks/use-toast'
import { Loader2 } from 'lucide-react'

interface OrderStatusUpdateProps {
  orderId: string
  currentStatus: OrderStatus
}

export function OrderStatusUpdate({
  orderId,
  currentStatus,
}: OrderStatusUpdateProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [isUpdating, setIsUpdating] = useState(false)

  const handleStatusChange = async (newStatus: OrderStatus) => {
    setIsUpdating(true)
    try {
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      })

      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Order status updated successfully',
        })
        router.refresh()
      } else {
        throw new Error('Failed to update order status')
      }
    } catch {
      toast({
        title: 'Error',
        description: 'Failed to update order status. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <div className='flex items-center gap-4'>
      <span className='text-sm font-medium'>Status:</span>
      <Select
        value={currentStatus}
        onValueChange={(value) => handleStatusChange(value as OrderStatus)}
        disabled={isUpdating}
      >
        <SelectTrigger className='w-40'>
          {isUpdating ? (
            <Loader2 className='h-4 w-4 animate-spin' />
          ) : (
            <SelectValue />
          )}
        </SelectTrigger>
        <SelectContent>
          <SelectItem value='PENDING'>Pending</SelectItem>
          <SelectItem value='PROCESSING'>Processing</SelectItem>
          <SelectItem value='SHIPPED'>Shipped</SelectItem>
          <SelectItem value='DELIVERED'>Delivered</SelectItem>
          <SelectItem value='CANCELLED'>Cancelled</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}


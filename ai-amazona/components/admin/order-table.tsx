'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/utils'
import { Eye, Package } from 'lucide-react'
import Link from 'next/link'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useState } from 'react'
import { OrderStatus } from '@prisma/client'

interface Order {
  id: string
  status: OrderStatus
  total: number
  createdAt: Date
  user: {
    name: string | null
    email: string
  }
  items: Array<{
    quantity: number
    price: number
    product: {
      name: string
      images: string[]
    }
  }>
}

interface OrderTableProps {
  orders: Order[]
}

export function OrderTable({ orders }: OrderTableProps) {
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  const handleStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    setUpdatingId(orderId)
    try {
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      })

      if (response.ok) {
        window.location.reload()
      } else {
        alert('Failed to update order status')
      }
    } catch (error) {
      console.error('Error updating order:', error)
      alert('Error updating order status')
    } finally {
      setUpdatingId(null)
    }
  }

  if (orders.length === 0) {
    return (
      <div className='text-center py-12'>
        <Package className='h-12 w-12 mx-auto mb-2 opacity-50' />
        <p className='text-muted-foreground'>No orders found</p>
      </div>
    )
  }

  return (
    <div className='border rounded-lg'>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order ID</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Items</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className='text-right'>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell className='font-mono text-sm'>
                {order.id.slice(0, 8)}...
              </TableCell>
              <TableCell>
                <div>
                  <div className='font-medium'>
                    {order.user.name || 'Anonymous'}
                  </div>
                  <div className='text-sm text-muted-foreground'>
                    {order.user.email}
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className='text-sm'>
                  {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                </div>
              </TableCell>
              <TableCell className='font-medium'>
                {formatCurrency(order.total)}
              </TableCell>
              <TableCell>
                <Select
                  value={order.status}
                  onValueChange={(value) =>
                    handleStatusChange(order.id, value as OrderStatus)
                  }
                  disabled={updatingId === order.id}
                >
                  <SelectTrigger className='w-32'>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='PENDING'>Pending</SelectItem>
                    <SelectItem value='PROCESSING'>Processing</SelectItem>
                    <SelectItem value='SHIPPED'>Shipped</SelectItem>
                    <SelectItem value='DELIVERED'>Delivered</SelectItem>
                    <SelectItem value='CANCELLED'>Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </TableCell>
              <TableCell>
                {new Date(order.createdAt).toLocaleDateString()}
              </TableCell>
              <TableCell className='text-right'>
                <Link href={`/admin/orders/${order.id}`}>
                  <Button variant='ghost' size='icon' title='View Details'>
                    <Eye className='h-4 w-4' />
                  </Button>
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}


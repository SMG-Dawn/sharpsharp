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
import { Eye, Mail } from 'lucide-react'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'

interface Customer {
  id: string
  name: string | null
  email: string
  createdAt: Date
  totalRevenue: number
  orderCount: number
}

interface CustomerTableProps {
  customers: Customer[]
}

export function CustomerTable({ customers }: CustomerTableProps) {
  if (customers.length === 0) {
    return (
      <div className='text-center py-12'>
        <Mail className='h-12 w-12 mx-auto mb-2 opacity-50' />
        <p className='text-muted-foreground'>No customers found</p>
      </div>
    )
  }

  return (
    <div className='border rounded-lg'>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Customer</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Orders</TableHead>
            <TableHead>Total Revenue</TableHead>
            <TableHead>Member Since</TableHead>
            <TableHead className='text-right'>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {customers.map((customer) => (
            <TableRow key={customer.id}>
              <TableCell>
                <div className='font-medium'>
                  {customer.name || 'Anonymous User'}
                </div>
              </TableCell>
              <TableCell>
                <div className='flex items-center gap-2'>
                  <Mail className='h-4 w-4 text-muted-foreground' />
                  {customer.email}
                </div>
              </TableCell>
              <TableCell>
                <Badge variant='secondary'>{customer.orderCount}</Badge>
              </TableCell>
              <TableCell className='font-medium'>
                {formatCurrency(customer.totalRevenue)}
              </TableCell>
              <TableCell>
                {new Date(customer.createdAt).toLocaleDateString()}
              </TableCell>
              <TableCell className='text-right'>
                <Link href={`/admin/customers/${customer.id}`}>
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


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
import { Eye, Edit, Trash2, Package } from 'lucide-react'
import Link from 'next/link'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { useState } from 'react'
import { useToast } from '@/hooks/use-toast'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface Rider {
  id: string
  name: string
  phone: string
  email: string | null
  available: boolean
  _count: {
    orders: number
  }
}

interface RiderTableProps {
  riders: Rider[]
  onUpdate: () => void
  page: number
  total: number
  perPage: number
  onPageChange: (page: number) => void
}

export function RiderTable({
  riders,
  onUpdate,
  page,
  total,
  perPage,
  onPageChange,
}: RiderTableProps) {
  const { toast } = useToast()
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  const handleDelete = async (riderId: string) => {
    setDeletingId(riderId)
    try {
      const response = await fetch(`/api/admin/riders/${riderId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Rider deleted successfully',
        })
        onUpdate()
      } else {
        const error = await response.json()
        toast({
          variant: 'destructive',
          title: 'Error',
          description: error.error || 'Failed to delete rider',
        })
      }
    } catch (error) {
      console.error('Error deleting rider:', error)
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to delete rider',
      })
    } finally {
      setDeletingId(null)
    }
  }

  const handleAvailabilityToggle = async (
    riderId: string,
    available: boolean
  ) => {
    setUpdatingId(riderId)
    try {
      const response = await fetch(`/api/admin/riders/${riderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ available }),
      })

      if (response.ok) {
        toast({
          title: 'Success',
          description: `Rider ${available ? 'activated' : 'deactivated'}`,
        })
        onUpdate()
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Failed to update rider availability',
        })
      }
    } catch (error) {
      console.error('Error updating rider:', error)
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to update rider availability',
      })
    } finally {
      setUpdatingId(null)
    }
  }

  if (riders.length === 0) {
    return (
      <div className='text-center py-12 border rounded-lg'>
        <Package className='h-12 w-12 mx-auto mb-2 opacity-50' />
        <p className='text-muted-foreground'>No riders found</p>
      </div>
    )
  }

  const totalPages = Math.ceil(total / perPage)

  return (
    <div className='space-y-4'>
      <div className='border rounded-lg'>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Orders</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className='text-right'>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {riders.map((rider) => (
              <TableRow key={rider.id}>
                <TableCell className='font-medium'>{rider.name}</TableCell>
                <TableCell>{rider.phone}</TableCell>
                <TableCell>{rider.email || '-'}</TableCell>
                <TableCell>
                  <div className='flex items-center gap-1'>
                    <Package className='h-4 w-4 text-muted-foreground' />
                    <span>{rider._count.orders}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Select
                    value={rider.available ? 'available' : 'unavailable'}
                    onValueChange={(value) =>
                      handleAvailabilityToggle(rider.id, value === 'available')
                    }
                    disabled={updatingId === rider.id}
                  >
                    <SelectTrigger className='w-32'>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value='available'>Available</SelectItem>
                      <SelectItem value='unavailable'>Unavailable</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className='text-right'>
                  <div className='flex items-center justify-end gap-2'>
                    <Link href={`/admin/riders/${rider.id}`}>
                      <Button variant='ghost' size='icon' title='View Details'>
                        <Eye className='h-4 w-4' />
                      </Button>
                    </Link>
                    <Link href={`/admin/riders/${rider.id}/edit`}>
                      <Button variant='ghost' size='icon' title='Edit'>
                        <Edit className='h-4 w-4' />
                      </Button>
                    </Link>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant='ghost'
                          size='icon'
                          title='Delete'
                          disabled={deletingId === rider.id}
                        >
                          <Trash2 className='h-4 w-4 text-destructive' />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Rider</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete {rider.name}? This
                            action cannot be undone.
                            {rider._count.orders > 0 && (
                              <span className='block mt-2 text-destructive'>
                                Warning: This rider has {rider._count.orders}{' '}
                                order(s). Please reassign orders before deleting.
                              </span>
                            )}
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(rider.id)}
                            className='bg-destructive text-destructive-foreground hover:bg-destructive/90'
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {totalPages > 1 && (
        <div className='flex items-center justify-between'>
          <p className='text-sm text-muted-foreground'>
            Showing {(page - 1) * perPage + 1} to{' '}
            {Math.min(page * perPage, total)} of {total} riders
          </p>
          <div className='flex gap-2'>
            <Button
              variant='outline'
              size='sm'
              onClick={() => onPageChange(page - 1)}
              disabled={page === 1}
            >
              Previous
            </Button>
            <Button
              variant='outline'
              size='sm'
              onClick={() => onPageChange(page + 1)}
              disabled={page >= totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}


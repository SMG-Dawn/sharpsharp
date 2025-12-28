'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useToast } from '@/hooks/use-toast'
import { Package, UserX } from 'lucide-react'
import Link from 'next/link'

interface Rider {
  id: string
  name: string
  phone: string
  available: boolean
}

interface RiderAssignmentProps {
  orderId: string
  currentRiderId: string | null
  onUpdate: () => void
}

export function RiderAssignment({
  orderId,
  currentRiderId,
  onUpdate,
}: RiderAssignmentProps) {
  const [riders, setRiders] = useState<Rider[]>([])
  const [selectedRiderId, setSelectedRiderId] = useState<string>(
    currentRiderId || ''
  )
  const [loading, setLoading] = useState(true)
  const [assigning, setAssigning] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    fetchAvailableRiders()
  }, [])

  const fetchAvailableRiders = async () => {
    try {
      const response = await fetch('/api/admin/riders')
      if (response.ok) {
        const data = await response.json()
        // Filter for available riders
        const availableRiders = (data.riders || []).filter((r: Rider) => r.available)
        setRiders(availableRiders)
      }
    } catch (error) {
      console.error('Error fetching riders:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAssignRider = async () => {
    if (!selectedRiderId) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please select a rider',
      })
      return
    }

    setAssigning(true)
    try {
      const response = await fetch(`/api/admin/orders/${orderId}/assign-rider`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ riderId: selectedRiderId }),
      })

      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Rider assigned successfully',
        })
        onUpdate()
      } else {
        const error = await response.json()
        toast({
          variant: 'destructive',
          title: 'Error',
          description: error.error || 'Failed to assign rider',
        })
      }
    } catch (error) {
      console.error('Error assigning rider:', error)
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to assign rider',
      })
    } finally {
      setAssigning(false)
    }
  }

  const handleUnassignRider = async () => {
    setAssigning(true)
    try {
      const response = await fetch(`/api/admin/orders/${orderId}/assign-rider`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ riderId: null }),
      })

      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Rider unassigned successfully',
        })
        setSelectedRiderId('')
        onUpdate()
      } else {
        const error = await response.json()
        toast({
          variant: 'destructive',
          title: 'Error',
          description: error.error || 'Failed to unassign rider',
        })
      }
    } catch (error) {
      console.error('Error unassigning rider:', error)
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to unassign rider',
      })
    } finally {
      setAssigning(false)
    }
  }

  const availableRiders = riders.filter((r) => r.available)

  return (
    <Card>
      <CardHeader>
        <CardTitle className='flex items-center gap-2'>
          <Package className='h-5 w-5' />
          Delivery Rider
        </CardTitle>
      </CardHeader>
      <CardContent className='space-y-4'>
        {loading ? (
          <p className='text-sm text-muted-foreground'>Loading riders...</p>
        ) : availableRiders.length === 0 ? (
          <div className='text-center py-4'>
            <UserX className='h-8 w-8 mx-auto mb-2 text-muted-foreground' />
            <p className='text-sm text-muted-foreground mb-2'>
              No available riders
            </p>
            <Button variant='outline' size='sm' asChild>
              <Link href='/admin/riders/new'>Add Rider</Link>
            </Button>
          </div>
        ) : (
          <>
            <Select
              value={selectedRiderId}
              onValueChange={setSelectedRiderId}
              disabled={assigning}
            >
              <SelectTrigger>
                <SelectValue placeholder='Select a rider' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value=''>None (Unassign)</SelectItem>
                {availableRiders.map((rider) => (
                  <SelectItem key={rider.id} value={rider.id}>
                    {rider.name} - {rider.phone}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className='flex gap-2'>
              {currentRiderId ? (
                <>
                  <Button
                    onClick={handleAssignRider}
                    disabled={assigning || selectedRiderId === currentRiderId}
                    className='flex-1'
                  >
                    {assigning ? 'Updating...' : 'Update Rider'}
                  </Button>
                  <Button
                    variant='outline'
                    onClick={handleUnassignRider}
                    disabled={assigning}
                  >
                    Unassign
                  </Button>
                </>
              ) : (
                <Button
                  onClick={handleAssignRider}
                  disabled={assigning || !selectedRiderId}
                  className='w-full'
                >
                  {assigning ? 'Assigning...' : 'Assign Rider'}
                </Button>
              )}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}


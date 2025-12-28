'use client'

import { useState, useEffect } from 'react'
import { RiderTable } from './rider-table'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Search, X } from 'lucide-react'

export function RiderList() {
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

  const [riders, setRiders] = useState<Rider[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [perPage] = useState(10)

  useEffect(() => {
    fetchRiders()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, search])

  const fetchRiders = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        page: page.toString(),
        perPage: perPage.toString(),
        ...(search && { search }),
      })

      const response = await fetch(`/api/admin/riders?${params}`)
      if (response.ok) {
        const data = await response.json()
        setRiders(data.riders || [])
        setTotal(data.total || 0)
      }
    } catch (error) {
      console.error('Error fetching riders:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (value: string) => {
    setSearch(value)
    setPage(1) // Reset to first page on search
  }

  const clearSearch = () => {
    setSearch('')
    setPage(1)
  }

  if (loading && riders.length === 0) {
    return (
      <div className='text-center py-12'>
        <p className='text-muted-foreground'>Loading riders...</p>
      </div>
    )
  }

  return (
    <div className='space-y-4'>
      <div className='flex items-center gap-2'>
        <div className='relative flex-1 max-w-sm'>
          <Search className='absolute left-2 top-2.5 h-4 w-4 text-muted-foreground' />
          <Input
            placeholder='Search riders by name, phone, or email...'
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className='pl-8'
          />
          {search && (
            <Button
              variant='ghost'
              size='icon'
              className='absolute right-0 top-0 h-full'
              onClick={clearSearch}
            >
              <X className='h-4 w-4' />
            </Button>
          )}
        </div>
      </div>

      <RiderTable
        riders={riders}
        onUpdate={fetchRiders}
        page={page}
        total={total}
        perPage={perPage}
        onPageChange={setPage}
      />
    </div>
  )
}


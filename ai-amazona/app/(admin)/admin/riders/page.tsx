import { Suspense } from 'react'
import { RiderList } from '@/components/admin/rider-list'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Plus } from 'lucide-react'

export default function RidersPage() {
  return (
    <div className='space-y-8'>
      <div className='flex items-center justify-between'>
        <div>
          <h2 className='text-3xl font-bold tracking-tight'>Riders</h2>
          <p className='text-muted-foreground'>
            Manage delivery riders and their assignments
          </p>
        </div>
        <Button asChild>
          <Link href='/admin/riders/new'>
            <Plus className='mr-2 h-4 w-4' />
            Add Rider
          </Link>
        </Button>
      </div>

      <Suspense
        fallback={
          <div className='space-y-4'>
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className='h-20 w-full' />
            ))}
          </div>
        }
      >
        <RiderList />
      </Suspense>
    </div>
  )
}



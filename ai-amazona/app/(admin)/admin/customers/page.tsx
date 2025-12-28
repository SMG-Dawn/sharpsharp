import { Suspense } from 'react'
import { CustomerList } from '@/components/admin/customer-list'
import { Skeleton } from '@/components/ui/skeleton'

export default function CustomersPage() {
  return (
    <div className='space-y-8'>
      <div>
        <h2 className='text-3xl font-bold tracking-tight'>Customers</h2>
        <p className='text-muted-foreground'>
          Manage customer accounts and view customer data
        </p>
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
        <CustomerList />
      </Suspense>
    </div>
  )
}



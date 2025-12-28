import { Suspense } from 'react'
import { OrderList } from '@/components/admin/order-list'
import { Skeleton } from '@/components/ui/skeleton'

export default function OrdersPage() {
  return (
    <div className='space-y-8'>
      <div>
        <h2 className='text-3xl font-bold tracking-tight'>Orders</h2>
        <p className='text-muted-foreground'>
          Manage and process customer orders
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
        <OrderList />
      </Suspense>
    </div>
  )
}



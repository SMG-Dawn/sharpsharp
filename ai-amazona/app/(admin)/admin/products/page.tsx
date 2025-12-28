import { Suspense } from 'react'
import { ProductList } from '@/components/admin/product-list'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import Link from 'next/link'
import { Skeleton } from '@/components/ui/skeleton'

export default function ProductsPage() {
  return (
    <div className='space-y-8'>
      <div className='flex items-center justify-between'>
        <div>
          <h2 className='text-3xl font-bold tracking-tight'>Products</h2>
          <p className='text-muted-foreground'>
            Manage your product catalog
          </p>
        </div>
        <Link href='/admin/products/new'>
          <Button>
            <Plus className='mr-2 h-4 w-4' />
            Add Product
          </Button>
        </Link>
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
        <ProductList />
      </Suspense>
    </div>
  )
}



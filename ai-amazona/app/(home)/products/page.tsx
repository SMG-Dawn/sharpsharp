'use client'

import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ProductGrid } from '@/components/products/product-grid'
import { ProductSidebar } from '@/components/products/product-sidebar'
import { ProductLoading } from '@/components/products/product-loading'
import { Badge } from '@/components/ui/badge'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const [products, setProducts] = useState<Array<{
    id: string
    name: string
    description: string
    price: number
    images: string[]
    reviews?: {
      rating: number
    }[]
  }>>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalProducts, setTotalProducts] = useState(0)

  const category = searchParams.get('category')
  const search = searchParams.get('search')
  const minPrice = searchParams.get('minPrice')
  const maxPrice = searchParams.get('maxPrice')
  const sort = searchParams.get('sort')
  const inStock = searchParams.get('inStock')

  useEffect(() => {
    let isMounted = true
    const fetchProducts = async () => {
      setLoading(true)
      setError(null)
      try {
        const queryParams = new URLSearchParams({
          page: currentPage.toString(),
          ...(category && { category }),
          ...(search && { search }),
          ...(minPrice && { minPrice }),
          ...(maxPrice && { maxPrice }),
          ...(sort && { sort }),
          ...(inStock && { inStock }),
        })

        const response = await fetch(`/api/products?${queryParams.toString()}`, {
          cache: 'no-store',
          headers: {
            'Content-Type': 'application/json',
          },
        })
        
        if (!response.ok) {
          const errorText = await response.text()
          throw new Error(`Failed to fetch products: ${response.status} ${response.statusText}. ${errorText}`)
        }
        
        const data = await response.json()

        // Only update state if component is still mounted
        if (isMounted) {
          // Ensure products is always an array
          const productsArray = Array.isArray(data.products) ? data.products : []
          setProducts(productsArray)
          setTotalProducts(typeof data.total === 'number' ? data.total : 0)
          setTotalPages(Math.ceil((typeof data.total === 'number' ? data.total : 0) / (typeof data.perPage === 'number' ? data.perPage : 12)))
          setError(null)
        }
      } catch (error) {
        console.error('Error fetching products:', error)
        if (isMounted) {
          setProducts([])
          setTotalProducts(0)
          setTotalPages(1)
          setError(error instanceof Error ? error.message : 'Failed to load products. Please try again.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchProducts()

    // Cleanup function to prevent state updates on unmounted component
    return () => {
      isMounted = false
    }
  }, [category, search, minPrice, maxPrice, sort, inStock, currentPage])

  const activeFilters = [
    category && { key: 'category', label: `Category: ${category}`, value: category },
    search && { key: 'search', label: `Search: "${search}"`, value: search },
    inStock && inStock !== 'all' && { key: 'inStock', label: inStock === 'inStock' ? 'In Stock Only' : 'Out of Stock', value: inStock },
    minPrice && { key: 'minPrice', label: `Min: ${minPrice}`, value: minPrice },
    maxPrice && { key: 'maxPrice', label: `Max: ${maxPrice}`, value: maxPrice },
  ].filter(Boolean) as Array<{ key: string; label: string; value: string }>

  const removeFilter = (filterKey: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.delete(filterKey)
    if (filterKey === 'page') params.set('page', '1')
    window.location.href = `/products?${params.toString()}`
  }

  const clearAllFilters = () => {
    window.location.href = '/products'
  }

  return (
    <div className='min-h-screen bg-background'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        <div className='flex flex-col lg:flex-row gap-8'>
          {/* Sidebar - Fixed width on large screens */}
          <aside className='w-full lg:w-80 flex-shrink-0'>
            <div className='sticky top-8'>
              <div className='bg-card border rounded-lg p-6 shadow-sm'>
                <h2 className='text-lg font-semibold mb-6'>Filters</h2>
                <ProductSidebar />
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className='flex-1 min-w-0'>
            {/* Header Section */}
            <div className='mb-6'>
              <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4'>
                <div>
                  <h1 className='text-3xl font-bold tracking-tight'>All Products</h1>
                  {!loading && (
                    <p className='text-sm text-muted-foreground mt-1.5'>
                      Showing {products.length} of {totalProducts} {totalProducts === 1 ? 'product' : 'products'}
                    </p>
                  )}
                </div>
              </div>

              {/* Active Filters */}
              {activeFilters.length > 0 && (
                <div className='flex flex-wrap items-center gap-2 p-4 bg-muted/50 rounded-lg border'>
                  <span className='text-sm font-medium text-muted-foreground'>Active filters:</span>
                  {activeFilters.map((filter) => (
                    <Badge
                      key={filter.key}
                      variant='secondary'
                      className='flex items-center gap-1.5 px-2.5 py-1'
                    >
                      <span className='text-xs'>{filter.label}</span>
                      <button
                        onClick={() => removeFilter(filter.key)}
                        className='ml-0.5 hover:bg-secondary-foreground/20 rounded-full p-0.5 transition-colors'
                        aria-label='Remove filter'
                      >
                        <X className='h-3 w-3' />
                      </button>
                    </Badge>
                  ))}
                  <Button
                    variant='ghost'
                    size='sm'
                    onClick={clearAllFilters}
                    className='h-7 text-xs ml-auto'
                  >
                    Clear all
                  </Button>
                </div>
              )}
            </div>

            {/* Error Message */}
            {error && !loading && (
              <div className='mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg'>
                <p className='text-sm text-destructive font-medium'>Error loading products</p>
                <p className='text-xs text-destructive/80 mt-1'>{error}</p>
                <Button
                  variant='outline'
                  size='sm'
                  onClick={() => {
                    setError(null)
                    window.location.reload()
                  }}
                  className='mt-3'
                >
                  Retry
                </Button>
              </div>
            )}

            {/* Products Grid */}
            {loading ? (
              <ProductLoading />
            ) : (
              <ProductGrid
                products={products}
                loading={loading}
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

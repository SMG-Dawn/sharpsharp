'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { formatPrice } from '@/lib/utils'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface Category {
  id: string
  name: string
}

export function ProductSidebar() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [categories, setCategories] = useState<Category[]>([])
  const [priceRange, setPriceRange] = useState([0, 5000])
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || 'all'
  )
  const [selectedSort, setSelectedSort] = useState(
    searchParams.get('sort') || 'default'
  )
  const [stockFilter, setStockFilter] = useState(
    searchParams.get('inStock') || 'all'
  )

  // Sync price range with URL params
  useEffect(() => {
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')
    if (minPrice || maxPrice) {
      setPriceRange([
        minPrice ? parseFloat(minPrice) : 0,
        maxPrice ? parseFloat(maxPrice) : 5000,
      ])
    }
  }, [searchParams])

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/categories')
        const data = await response.json()
        setCategories(data)
      } catch (error) {
        console.error('Error fetching categories:', error)
      }
    }

    fetchCategories()
  }, [])

  const handleFilter = () => {
    const params = new URLSearchParams()
    if (selectedCategory && selectedCategory !== 'all')
      params.set('category', selectedCategory)
    if (selectedSort && selectedSort !== 'default')
      params.set('sort', selectedSort)
    if (stockFilter && stockFilter !== 'all')
      params.set('inStock', stockFilter)
    if (priceRange[0] > 0) params.set('minPrice', priceRange[0].toString())
    if (priceRange[1] < 5000) params.set('maxPrice', priceRange[1].toString())

    router.push(`/products?${params.toString()}`)
  }

  const handleReset = () => {
    setSelectedCategory('all')
    setSelectedSort('default')
    setStockFilter('all')
    setPriceRange([0, 5000])
    router.push('/products')
  }

  return (
    <div className='space-y-6'>
      {/* Category Filter */}
      <div className='space-y-3'>
        <Label className='text-sm font-semibold'>Category</Label>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className='w-full'>
            <SelectValue placeholder='Select category' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='all'>All Categories</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Price Range Filter */}
      <div className='space-y-3'>
        <Label className='text-sm font-semibold'>Price Range</Label>
        <div className='px-1'>
          <Slider
            value={priceRange}
            min={0}
            max={5000}
            step={50}
            onValueChange={setPriceRange}
            className='w-full'
          />
        </div>
        <div className='flex justify-between items-center text-sm pt-1'>
          <span className='font-medium'>{formatPrice(priceRange[0])}</span>
          <span className='text-muted-foreground'>to</span>
          <span className='font-medium'>{formatPrice(priceRange[1])}</span>
        </div>
      </div>

      {/* Stock Availability Filter */}
      <div className='space-y-3'>
        <Label className='text-sm font-semibold'>Stock Availability</Label>
        <Select value={stockFilter} onValueChange={setStockFilter}>
          <SelectTrigger className='w-full'>
            <SelectValue placeholder='Stock status' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='all'>All Products</SelectItem>
            <SelectItem value='inStock'>In Stock Only</SelectItem>
            <SelectItem value='outOfStock'>Out of Stock</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Sort By */}
      <div className='space-y-3'>
        <Label className='text-sm font-semibold'>Sort By</Label>
        <Select value={selectedSort} onValueChange={setSelectedSort}>
          <SelectTrigger className='w-full'>
            <SelectValue placeholder='Sort by' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='default'>Default (Newest)</SelectItem>
            <SelectItem value='price_asc'>Price: Low to High</SelectItem>
            <SelectItem value='price_desc'>Price: High to Low</SelectItem>
            <SelectItem value='name_asc'>Name: A to Z</SelectItem>
            <SelectItem value='name_desc'>Name: Z to A</SelectItem>
            <SelectItem value='rating_desc'>Highest Rated</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Action Buttons */}
      <div className='space-y-2 pt-2'>
        <Button onClick={handleFilter} className='w-full' size='lg'>
          Apply Filters
        </Button>
        <Button 
          onClick={handleReset} 
          variant='outline' 
          className='w-full'
          size='lg'
        >
          Reset Filters
        </Button>
      </div>
    </div>
  )
}

import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { Prisma } from '@prisma/client'
import { parseImages } from '@/lib/utils'

const ITEMS_PER_PAGE = 12

// Cache products API for 60 seconds (revalidate)
export const revalidate = 60

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    const minPrice = parseFloat(searchParams.get('minPrice') || '0')
    const maxPrice = parseFloat(searchParams.get('maxPrice') || '50000')
    const sort = searchParams.get('sort')
    const inStock = searchParams.get('inStock')

    // Build where clause for filtering
    const where: Prisma.ProductWhereInput = {
      AND: [
        { price: { gte: minPrice } },
        { price: { lte: maxPrice } },
        ...(category ? [{ categoryId: category }] : []),
        ...(inStock === 'inStock' ? [{ stock: { gt: 0 } }] : []),
        ...(inStock === 'outOfStock' ? [{ stock: { lte: 0 } }] : []),
        ...(search
          ? [
              {
                OR: [
                  {
                    name: {
                      contains: search,
                      mode: 'insensitive' as Prisma.QueryMode,
                    },
                  },
                  {
                    description: {
                      contains: search,
                      mode: 'insensitive' as Prisma.QueryMode,
                    },
                  },
                ],
              },
            ]
          : []),
      ],
    }

    // Build orderBy clause for sorting
    let orderBy: Prisma.ProductOrderByWithRelationInput = {}
    switch (sort) {
      case 'price_asc':
        orderBy = { price: 'asc' }
        break
      case 'price_desc':
        orderBy = { price: 'desc' }
        break
      case 'name_asc':
        orderBy = { name: 'asc' }
        break
      case 'name_desc':
        orderBy = { name: 'desc' }
        break
      default:
        orderBy = { createdAt: 'desc' }
    }

    // Get total count for pagination
    const total = await prisma.product.count({ where })

    // Get products with pagination
    const products = await prisma.product.findMany({
      where,
      orderBy,
      skip: (page - 1) * ITEMS_PER_PAGE,
      take: ITEMS_PER_PAGE,
      include: {
        category: true,
        reviews: {
          select: {
            rating: true,
          },
        },
      },
    })

    // Calculate average rating for each product
    const productsWithRating = products.map(product => {
      const avgRating = product.reviews.length > 0
        ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length
        : 0

      return {
        ...product,
        images: parseImages(product.images),
        averageRating: avgRating,
      }
    })

    // Sort by rating if needed
    let sortedProducts = productsWithRating
    if (sort === 'rating_desc') {
      sortedProducts = [...productsWithRating].sort((a, b) => b.averageRating - a.averageRating)
    }

    // Ensure we always return an array
    const safeProducts = Array.isArray(sortedProducts) ? sortedProducts : []
    
    // Add cache headers for better performance
    const response = NextResponse.json({
      products: safeProducts,
      total: typeof total === 'number' ? total : 0,
      perPage: ITEMS_PER_PAGE,
      page: typeof page === 'number' ? page : 1,
    })
    
    // Cache for 60 seconds
    response.headers.set('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=120')
    
    return response
  } catch (error) {
    console.error('Products API Error:', error)
    // Return empty results instead of error to prevent UI breakage
    return NextResponse.json({
      products: [],
      total: 0,
      perPage: ITEMS_PER_PAGE,
      page: 1,
    }, { status: 200 }) // Always return 200 to prevent client-side errors
  }
}

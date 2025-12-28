import { GET } from '@/app/api/products/route'
import { NextRequest } from 'next/server'
import prisma from '@/lib/prisma'

// Mock Prisma
jest.mock('@/lib/prisma', () => ({
  __esModule: true,
  default: {
    product: {
      count: jest.fn(),
      findMany: jest.fn(),
    },
  },
}))

describe('/api/products', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should return products with pagination', async () => {
    const mockProducts = [
      {
        id: '1',
        name: 'Test Product',
        price: 100,
        images: ['/img1.jpg'],
        reviews: [],
        category: { id: '1', name: 'Category' },
      },
    ]

    ;(prisma.product.count as jest.Mock).mockResolvedValue(1)
    ;(prisma.product.findMany as jest.Mock).mockResolvedValue(mockProducts)

    const request = new NextRequest('http://localhost:3000/api/products?page=1')
    const response = await GET(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.products).toBeDefined()
    expect(Array.isArray(data.products)).toBe(true)
    expect(data.total).toBe(1)
    expect(data.page).toBe(1)
  })

  it('should filter by category', async () => {
    ;(prisma.product.count as jest.Mock).mockResolvedValue(0)
    ;(prisma.product.findMany as jest.Mock).mockResolvedValue([])

    const request = new NextRequest(
      'http://localhost:3000/api/products?category=cat1'
    )
    await GET(request)

    expect(prisma.product.findMany).toHaveBeenCalled()
    const callArgs = (prisma.product.findMany as jest.Mock).mock.calls[0][0]
    expect(callArgs.where.AND).toContainEqual({ categoryId: 'cat1' })
  })

  it('should filter by search query', async () => {
    ;(prisma.product.count as jest.Mock).mockResolvedValue(0)
    ;(prisma.product.findMany as jest.Mock).mockResolvedValue([])

    const request = new NextRequest(
      'http://localhost:3000/api/products?search=test'
    )
    await GET(request)

    expect(prisma.product.findMany).toHaveBeenCalled()
  })

  it('should filter by price range', async () => {
    ;(prisma.product.count as jest.Mock).mockResolvedValue(0)
    ;(prisma.product.findMany as jest.Mock).mockResolvedValue([])

    const request = new NextRequest(
      'http://localhost:3000/api/products?minPrice=10&maxPrice=100'
    )
    await GET(request)

    expect(prisma.product.findMany).toHaveBeenCalled()
    const callArgs = (prisma.product.findMany as jest.Mock).mock.calls[0][0]
    expect(callArgs.where.AND).toContainEqual({ price: { gte: 10 } })
    expect(callArgs.where.AND).toContainEqual({ price: { lte: 100 } })
  })

  it('should sort by price ascending', async () => {
    ;(prisma.product.count as jest.Mock).mockResolvedValue(0)
    ;(prisma.product.findMany as jest.Mock).mockResolvedValue([])

    const request = new NextRequest(
      'http://localhost:3000/api/products?sort=price_asc'
    )
    await GET(request)

    const callArgs = (prisma.product.findMany as jest.Mock).mock.calls[0][0]
    expect(callArgs.orderBy).toEqual({ price: 'asc' })
  })

  it('should handle errors gracefully', async () => {
    ;(prisma.product.count as jest.Mock).mockRejectedValue(
      new Error('Database error')
    )

    const request = new NextRequest('http://localhost:3000/api/products')
    const response = await GET(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.products).toEqual([])
    expect(data.total).toBe(0)
  })

  it('should return empty array on database error', async () => {
    ;(prisma.product.findMany as jest.Mock).mockRejectedValue(
      new Error('Connection failed')
    )
    ;(prisma.product.count as jest.Mock).mockRejectedValue(
      new Error('Connection failed')
    )

    const request = new NextRequest('http://localhost:3000/api/products')
    const response = await GET(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(Array.isArray(data.products)).toBe(true)
    expect(data.products.length).toBe(0)
  })
})



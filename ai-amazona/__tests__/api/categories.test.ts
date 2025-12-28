import { GET } from '@/app/api/categories/route'
import prisma from '@/lib/prisma'
import { NextRequest } from 'next/server'

// Mock Prisma
jest.mock('@/lib/prisma', () => ({
  __esModule: true,
  default: {
    category: {
      findMany: jest.fn(),
    },
  },
}))

describe('/api/categories', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should return categories', async () => {
    const mockCategories = [
      { id: '1', name: 'Category 1' },
      { id: '2', name: 'Category 2' },
    ]

    ;(prisma.category.findMany as jest.Mock).mockResolvedValue(mockCategories)

    const request = new NextRequest('http://localhost:3000/api/categories')
    const response = await GET()
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(Array.isArray(data)).toBe(true)
    expect(data).toEqual(mockCategories)
    expect(prisma.category.findMany).toHaveBeenCalledWith({
      orderBy: { name: 'asc' },
    })
  })

  it('should handle errors', async () => {
    ;(prisma.category.findMany as jest.Mock).mockRejectedValue(
      new Error('Database error')
    )

    const response = await GET()
    const data = await response.json()

    expect(response.status).toBe(500)
    expect(data.error).toBe('Internal Server Error')
  })

  it('should return empty array when no categories exist', async () => {
    ;(prisma.category.findMany as jest.Mock).mockResolvedValue([])

    const response = await GET()
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data).toEqual([])
  })
})


import { render, screen } from '@testing-library/react'
import { ProductCard } from '@/components/ui/product-card'
import { useCart } from '@/store/use-cart'
import { useToast } from '@/hooks/use-toast'

// Mock dependencies
jest.mock('@/store/use-cart')
jest.mock('@/hooks/use-toast')
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}))

const mockAddItem = jest.fn()
const mockToast = jest.fn()

beforeEach(() => {
  ;(useCart as jest.Mock).mockReturnValue({
    addItem: mockAddItem,
  })
  ;(useToast as jest.Mock).mockReturnValue({
    toast: mockToast,
  })
})

describe('ProductCard', () => {
  const mockProduct = {
    id: '1',
    name: 'Test Product',
    description: 'Test Description',
    price: 100,
    images: ['/test-image.jpg'],
    reviews: [{ rating: 4 }, { rating: 5 }],
  }

  it('should render product information', () => {
    render(<ProductCard product={mockProduct} />)

    expect(screen.getByText('Test Product')).toBeInTheDocument()
    expect(screen.getByText('Test Description')).toBeInTheDocument()
    expect(screen.getByText(/GHS.*100/)).toBeInTheDocument()
  })

  it('should display product image', () => {
    render(<ProductCard product={mockProduct} />)

    const image = screen.getByAltText('Test Product')
    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute('src', expect.stringContaining('test-image.jpg'))
  })

  it('should display rating stars', () => {
    render(<ProductCard product={mockProduct} />)

    // Check for review count
    expect(screen.getByText('(2)')).toBeInTheDocument()
  })

  it('should handle missing product gracefully', () => {
    const { container } = render(<ProductCard product={null as any} />)
    expect(container.firstChild).toBeNull()
  })

  it('should handle product without reviews', () => {
    const productWithoutReviews = {
      ...mockProduct,
      reviews: [],
    }

    render(<ProductCard product={productWithoutReviews} />)
    expect(screen.getByText('(0)')).toBeInTheDocument()
  })
})



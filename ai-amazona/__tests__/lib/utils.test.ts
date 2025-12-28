import { formatPrice, formatCurrency, parseImages, cn } from '@/lib/utils'

describe('Utils', () => {
  describe('formatPrice', () => {
    it('should format price in GHS currency', () => {
      const formatted = formatPrice(100)
      // GHS currency can be displayed as "GHS" or "GH₵"
      expect(formatted).toMatch(/GH[₵S]/)
      expect(formatted).toContain('100')
    })

    it('should handle decimal prices', () => {
      const formatted = formatPrice(99.99)
      expect(formatted).toContain('99.99')
    })

    it('should handle zero', () => {
      expect(formatPrice(0)).toContain('0')
    })
  })

  describe('formatCurrency', () => {
    it('should format currency in GHS', () => {
      const formatted = formatCurrency(50)
      // GHS currency can be displayed as "GHS" or "GH₵"
      expect(formatted).toMatch(/GH[₵S]/)
    })

    it('should match formatPrice output', () => {
      expect(formatCurrency(100)).toBe(formatPrice(100))
    })
  })

  describe('parseImages', () => {
    it('should return array if input is already array', () => {
      const images = ['/img1.jpg', '/img2.jpg']
      expect(parseImages(images)).toEqual(images)
    })

    it('should parse JSON string to array', () => {
      const jsonString = '["/img1.jpg", "/img2.jpg"]'
      expect(parseImages(jsonString)).toEqual(['/img1.jpg', '/img2.jpg'])
    })

    it('should handle single image string', () => {
      expect(parseImages('/img1.jpg')).toEqual(['/img1.jpg'])
    })

    it('should handle empty string', () => {
      expect(parseImages('')).toEqual([])
    })

    it('should handle invalid JSON gracefully', () => {
      expect(parseImages('invalid json')).toEqual(['invalid json'])
    })
  })

  describe('cn', () => {
    it('should merge class names', () => {
      expect(cn('foo', 'bar')).toBe('foo bar')
    })

    it('should handle conditional classes', () => {
      expect(cn('foo', false && 'bar', 'baz')).toBe('foo baz')
    })

    it('should handle empty inputs', () => {
      expect(cn()).toBe('')
    })
  })
})


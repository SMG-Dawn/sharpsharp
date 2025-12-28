import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat('en-GH', {
    style: 'currency',
    currency: 'GHS',
  }).format(price)
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-GH', {
    style: 'currency',
    currency: 'GHS',
  }).format(amount)
}

export function parseImages(images: string | string[]): string[] {
  if (Array.isArray(images)) {
    return images
  }
  try {
    return JSON.parse(images)
  } catch {
    // If parsing fails, treat as single image string
    return images ? [images] : []
  }
}
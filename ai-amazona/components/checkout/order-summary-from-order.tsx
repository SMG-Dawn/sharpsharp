'use client'

import { formatPrice } from '@/lib/utils'
import Image from 'next/image'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Order, OrderItem, Product } from '@prisma/client'

interface OrderSummaryFromOrderProps {
  order: Order & {
    items: (OrderItem & {
      product: Product
    })[]
  }
  showShipping?: boolean
  showTax?: boolean
}

export function OrderSummaryFromOrder({
  order,
  showShipping = true,
  showTax = true,
}: OrderSummaryFromOrderProps) {
  const items = order.items

  if (items.length === 0) {
    return (
      <div className='text-center py-8'>
        <p className='text-muted-foreground'>No items in this order</p>
      </div>
    )
  }

  // Calculate subtotal from items
  const subtotal = items.reduce((total, item) => {
    return total + item.price * item.quantity
  }, 0)

  const shipping = 10 // Fixed shipping cost (GHS)
  const tax = subtotal * 0.1 // 10% tax
  const total = showShipping && showTax ? subtotal + shipping + tax : subtotal

  return (
    <div className='space-y-6'>
      <ScrollArea className='h-[300px] pr-4'>
        <div className='space-y-4'>
          {items.map((item) => {
            const productImages = Array.isArray(item.product.images)
              ? item.product.images
              : typeof item.product.images === 'string'
                ? JSON.parse(item.product.images || '[]')
                : []
            const firstImage = productImages[0] || '/placeholder-product.jpg'

            return (
              <div key={item.id} className='flex items-start gap-4'>
                <div className='relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg border'>
                  <Image
                    src={firstImage}
                    alt={item.product.name}
                    fill
                    className='object-cover'
                    sizes='80px'
                  />
                </div>
                <div className='flex-1 min-w-0'>
                  <h3 className='font-medium text-sm line-clamp-2'>
                    {item.product.name}
                  </h3>
                  <p className='text-xs text-muted-foreground mt-1'>
                    Qty: {item.quantity}
                  </p>
                  <p className='text-sm font-semibold mt-2'>
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </ScrollArea>

      <Separator />

      <div className='space-y-3'>
        <div className='flex justify-between text-sm'>
          <span className='text-muted-foreground'>Subtotal</span>
          <span className='font-medium'>{formatPrice(subtotal)}</span>
        </div>
        {showShipping && (
          <div className='flex justify-between text-sm'>
            <span className='text-muted-foreground'>Shipping</span>
            <span className='font-medium'>{formatPrice(shipping)}</span>
          </div>
        )}
        {showTax && (
          <div className='flex justify-between text-sm'>
            <span className='text-muted-foreground'>Tax (10%)</span>
            <span className='font-medium'>{formatPrice(tax)}</span>
          </div>
        )}
        <Separator />
        <div className='flex justify-between text-base'>
          <span className='font-semibold'>Total</span>
          <span className='font-bold text-lg'>
            {formatPrice(order.total || total)}
          </span>
        </div>
      </div>
    </div>
  )
}



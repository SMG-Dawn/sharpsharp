/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { auth } from '@/auth'
import { sendOrderConfirmationEmail } from '@/lib/email'

export async function POST(req: Request) {
  try {
    const session = await auth()

    if (!session?.user) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    const body = await req.json()
    const { items, shippingInfo, subtotal, tax, shipping, total } = body

    if (!items?.length) {
      return new NextResponse('Cart is empty', { status: 400 })
    }

    if (!shippingInfo) {
      return new NextResponse('Shipping information is required', { status: 400 })
    }

    // Validate shipping info
    if (!shippingInfo.address || !shippingInfo.city || !shippingInfo.state || !shippingInfo.zipCode || !shippingInfo.country) {
      return new NextResponse('All shipping fields are required', { status: 400 })
    }

    // Create or get shipping address
    const address = await prisma.address.create({
      data: {
        userId: session.user.id,
        street: shippingInfo.address,
        city: shippingInfo.city,
        state: shippingInfo.state,
        postalCode: shippingInfo.zipCode,
        country: shippingInfo.country || 'Ghana',
        isDefault: false,
      },
    })

    // Verify products exist and check stock
    const productIds = items.map((item: any) => item.productId || item.id)
    const products = await prisma.product.findMany({
      where: {
        id: {
          in: productIds,
        },
      },
    })

    if (products.length !== items.length) {
      return new NextResponse('Some products not found', { status: 400 })
    }

    // Check stock levels
    for (const item of items) {
      const product = products.find((p) => p.id === (item.productId || item.id))
      if (product && product.stock < item.quantity) {
        return new NextResponse(
          `Insufficient stock for ${product.name}. Available: ${product.stock}`,
          { status: 400 }
        )
      }
    }

    // Create order with items and update stock in a transaction
    const order = await prisma.$transaction(async (tx) => {
      // Create order
      const newOrder = await tx.order.create({
        data: {
          userId: session.user.id,
          status: 'PENDING',
          total: total || subtotal + tax + shipping,
          addressId: address.id,
          paymentMethod: 'mobile_money', // Default to mobile money
          items: {
            create: items.map((item: any) => ({
              productId: item.productId || item.id,
              quantity: item.quantity,
              price: item.price,
            })),
          },
        },
        include: {
          items: {
            include: {
              product: true,
            },
          },
          user: {
            select: {
              name: true,
              email: true,
            },
          },
        },
      })

      // Update product stock
      for (const item of items) {
        await tx.product.update({
          where: { id: item.productId || item.id },
          data: {
            stock: {
              decrement: item.quantity,
            },
          },
        })
      }

      // Note: Cart is stored in localStorage on client side
      // We don't need to clear server-side cart here
      // The client will clear it after successful order creation

      return newOrder
    })

    // Send order confirmation email (non-blocking)
    sendOrderConfirmationEmail({
      to: order.user.email,
      orderId: order.id,
      customerName: order.user.name || 'Customer',
      orderTotal: order.total,
      items: order.items.map((item) => ({
        name: item.product.name,
        quantity: item.quantity,
        price: item.price,
      })),
      shippingAddress: {
        street: address.street,
        city: address.city,
        state: address.state,
        postalCode: address.postalCode,
        country: address.country,
      },
      paymentMethod: order.paymentMethod || undefined,
    }).catch((error) => {
      console.error('Failed to send order confirmation email:', error)
      // Don't fail the request if email fails
    })

    return NextResponse.json({
      orderId: order.id,
    })
  } catch (error) {
    console.error('[CHECKOUT_ERROR]', error)
    const errorMessage =
      error instanceof Error ? error.message : 'Internal server error'
    return NextResponse.json(
      { error: errorMessage, message: errorMessage },
      { status: 500 }
    )
  }
}

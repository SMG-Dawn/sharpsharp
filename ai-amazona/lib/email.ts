import { Resend } from 'resend'

// Lazy initialization to prevent build errors when API key is not set
function getResend() {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return null
  }
  return new Resend(apiKey)
}

const FROM_EMAIL = process.env.FROM_EMAIL || 'SharpSharp <noreply@sharpsharp.com>'
const BASE_URL = process.env.NEXTAUTH_URL || 'http://localhost:3000'

interface OrderConfirmationEmailProps {
  to: string
  orderId: string
  customerName: string
  orderTotal: number
  items: Array<{
    name: string
    quantity: number
    price: number
  }>
  shippingAddress: {
    street: string
    city: string
    state: string
    postalCode: string
    country: string
  }
  paymentMethod?: string
}

interface ShippingUpdateEmailProps {
  to: string
  customerName: string
  orderId: string
  status: 'PROCESSING' | 'SHIPPED' | 'DELIVERED'
  trackingNumber?: string
}

interface PasswordResetEmailProps {
  to: string
  name: string
  resetToken: string
}

export async function sendOrderConfirmationEmail({
  to,
  orderId,
  customerName,
  orderTotal,
  items,
  shippingAddress,
  paymentMethod,
}: OrderConfirmationEmailProps) {
  if (!process.env.RESEND_API_KEY) {
    console.warn('RESEND_API_KEY not set, skipping email')
    return { success: false, error: 'Email service not configured' }
  }

  try {
    const itemsHtml = items
      .map(
        (item) => `
      <tr>
        <td style="padding: 8px; border-bottom: 1px solid #eee;">${item.name}</td>
        <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
        <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: right;">GH₵${item.price.toFixed(2)}</td>
        <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: right;">GH₵${(item.price * item.quantity).toFixed(2)}</td>
      </tr>
    `
      )
      .join('')

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Order Confirmation - GoDrop</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0;">SharpSharp</h1>
            <p style="color: white; margin: 10px 0 0 0;">WE DEY COME, SHARP SHARP! Express Shopping Delivery in Ghana</p>
          </div>
          
          <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
            <h2 style="color: #333; margin-top: 0;">Order Confirmation</h2>
            <p>Hi ${customerName},</p>
            <p>Thank you for your order! We've received your order and will begin processing it shortly.</p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #667eea;">Order Details</h3>
              <p><strong>Order ID:</strong> #${orderId.slice(-8)}</p>
              ${paymentMethod ? `<p><strong>Payment Method:</strong> ${paymentMethod.replace('_', ' ').toUpperCase()}</p>` : ''}
              
              <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
                <thead>
                  <tr style="background: #f5f5f5;">
                    <th style="padding: 8px; text-align: left; border-bottom: 2px solid #ddd;">Product</th>
                    <th style="padding: 8px; text-align: center; border-bottom: 2px solid #ddd;">Qty</th>
                    <th style="padding: 8px; text-align: right; border-bottom: 2px solid #ddd;">Price</th>
                    <th style="padding: 8px; text-align: right; border-bottom: 2px solid #ddd;">Total</th>
                  </tr>
                </thead>
                <tbody>
                  ${itemsHtml}
                </tbody>
                <tfoot>
                  <tr>
                    <td colspan="3" style="padding: 8px; text-align: right; font-weight: bold; border-top: 2px solid #ddd;">Total:</td>
                    <td style="padding: 8px; text-align: right; font-weight: bold; border-top: 2px solid #ddd;">GH₵${orderTotal.toFixed(2)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #667eea;">Shipping Address</h3>
              <p>
                ${shippingAddress.street}<br>
                ${shippingAddress.city}, ${shippingAddress.state} ${shippingAddress.postalCode}<br>
                ${shippingAddress.country}
              </p>
            </div>
            
            <p>You can track your order status in your account dashboard.</p>
            <a href="${BASE_URL}/dashboard/orders" style="display: inline-block; background: #667eea; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 20px 0;">View Order</a>
            
            <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 14px;">
              If you have any questions, please contact us at support@sharpsharp.com
            </p>
          </div>
        </body>
      </html>
    `

    const resend = getResend()
    if (!resend) {
      console.warn('RESEND_API_KEY not set, skipping email')
      return { success: false, error: 'Email service not configured' }
    }

    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [to],
      subject: `Order Confirmation - Order #${orderId.slice(-8)}`,
      html,
    })

    if (error) {
      console.error('Error sending order confirmation email:', error)
      return { success: false, error }
    }

    return { success: true, data }
  } catch (error) {
    console.error('Error sending order confirmation email:', error)
    return { success: false, error }
  }
}

export async function sendShippingUpdateEmail({
  to,
  customerName,
  orderId,
  status,
  trackingNumber,
}: ShippingUpdateEmailProps) {
  if (!process.env.RESEND_API_KEY) {
    console.warn('RESEND_API_KEY not set, skipping email')
    return { success: false, error: 'Email service not configured' }
  }

  try {
    const statusMessages: Record<string, { title: string; message: string }> = {
      PROCESSING: {
        title: 'Order Processing',
        message: 'Your order is being prepared for shipment.',
      },
      SHIPPED: {
        title: 'Order Shipped!',
        message: 'Your order has been shipped and is on its way to you.',
      },
      DELIVERED: {
        title: 'Order Delivered!',
        message: 'Your order has been delivered. We hope you enjoy your purchase!',
      },
    }

    const statusInfo = statusMessages[status] || statusMessages.PROCESSING

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>${statusInfo.title} - SharpSharp</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0;">SharpSharp</h1>
            <p style="color: white; margin: 10px 0 0 0;">WE DEY COME, SHARP SHARP! Express Shopping Delivery in Ghana</p>
          </div>
          
          <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
            <h2 style="color: #333; margin-top: 0;">${statusInfo.title}</h2>
            <p>Hi ${customerName},</p>
            <p>${statusInfo.message}</p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Order ID:</strong> #${orderId.slice(-8)}</p>
              ${trackingNumber ? `<p><strong>Tracking Number:</strong> ${trackingNumber}</p>` : ''}
            </div>
            
            <a href="${BASE_URL}/dashboard/orders" style="display: inline-block; background: #667eea; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 20px 0;">Track Order</a>
            
            <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 14px;">
              If you have any questions, please contact us at support@sharpsharp.com
            </p>
          </div>
        </body>
      </html>
    `

    const resend = getResend()
    if (!resend) {
      console.warn('RESEND_API_KEY not set, skipping email')
      return { success: false, error: 'Email service not configured' }
    }

    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [to],
      subject: `${statusInfo.title} - Order #${orderId.slice(-8)}`,
      html,
    })

    if (error) {
      console.error('Error sending shipping update email:', error)
      return { success: false, error }
    }

    return { success: true, data }
  } catch (error) {
    console.error('Error sending shipping update email:', error)
    return { success: false, error }
  }
}

export async function sendPasswordResetEmail({
  to,
  name,
  resetToken,
}: PasswordResetEmailProps) {
  if (!process.env.RESEND_API_KEY) {
    console.warn('RESEND_API_KEY not set, skipping email')
    return { success: false, error: 'Email service not configured' }
  }

  try {
    const resetUrl = `${BASE_URL}/auth/reset-password?token=${resetToken}`

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Reset Your Password - SharpSharp</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0;">SharpSharp</h1>
            <p style="color: white; margin: 10px 0 0 0;">WE DEY COME, SHARP SHARP! Express Shopping Delivery in Ghana</p>
          </div>
          
          <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
            <h2 style="color: #333; margin-top: 0;">Reset Your Password</h2>
            <p>Hi ${name},</p>
            <p>We received a request to reset your password. Click the button below to create a new password:</p>
            
            <a href="${resetUrl}" style="display: inline-block; background: #667eea; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; margin: 20px 0;">Reset Password</a>
            
            <p style="color: #666; font-size: 14px;">Or copy and paste this link into your browser:</p>
            <p style="color: #667eea; font-size: 12px; word-break: break-all;">${resetUrl}</p>
            
            <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 14px;">
              This link will expire in 1 hour. If you didn't request a password reset, please ignore this email.
            </p>
          </div>
        </body>
      </html>
    `

    const resend = getResend()
    if (!resend) {
      console.warn('RESEND_API_KEY not set, skipping email')
      return { success: false, error: 'Email service not configured' }
    }

    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: [to],
      subject: 'Reset Your Password - SharpSharp',
      html,
    })

    if (error) {
      console.error('Error sending password reset email:', error)
      return { success: false, error }
    }

    return { success: true, data }
  } catch (error) {
    console.error('Error sending password reset email:', error)
    return { success: false, error }
  }
}


import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { sendPasswordResetEmail } from '@/lib/email'
import { randomBytes } from 'crypto'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { email } = body

    if (!email) {
      return new NextResponse('Email is required', { status: 400 })
    }

    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email },
    })

    // Don't reveal if user exists or not (security best practice)
    if (!user) {
      // Return success even if user doesn't exist to prevent email enumeration
      return NextResponse.json({
        message:
          'If an account with that email exists, we have sent a password reset link.',
      })
    }

    // Generate reset token
    const resetToken = randomBytes(32).toString('hex')
    // const resetTokenExpiry = new Date(Date.now() + 3600000) // 1 hour from now

    // Store reset token (you might want to add a separate table for this)
    // For now, we'll use a simple approach - in production, use a dedicated table
    // await prisma.passwordResetToken.create({
    //   data: {
    //     userId: user.id,
    //     token: resetToken,
    //     expiresAt: resetTokenExpiry,
    //   },
    // })

    // Send password reset email
    await sendPasswordResetEmail({
      to: user.email,
      name: user.name || 'User',
      resetToken,
    })

    return NextResponse.json({
      message:
        'If an account with that email exists, we have sent a password reset link.',
    })
  } catch (error) {
    console.error('Error in forgot password:', error)
    return new NextResponse('Internal error', { status: 500 })
  }
}


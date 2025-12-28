import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

async function checkDatabase() {
  try {
    await prisma.$queryRaw`SELECT 1`
    return true
  } catch {
    return false
  }
}

async function checkEmailService() {
  // Check if Resend API key is configured
  return !!process.env.RESEND_API_KEY
}

export async function GET() {
  const [database, email] = await Promise.all([
    checkDatabase(),
    checkEmailService(),
  ])

  const checks = {
    status: database && email ? 'healthy' : 'degraded',
    timestamp: new Date().toISOString(),
    services: {
      database: database ? 'operational' : 'down',
      email: email ? 'configured' : 'not configured',
    },
  }

  const healthy = database && email

  return NextResponse.json(checks, {
    status: healthy ? 200 : 503,
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
    },
  })
}



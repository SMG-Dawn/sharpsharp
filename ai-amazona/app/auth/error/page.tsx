'use client'

import { useSearchParams } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { AlertCircle } from 'lucide-react'
import Link from 'next/link'

export default function AuthErrorPage() {
  const searchParams = useSearchParams()
  const error = searchParams.get('error')

  const getErrorMessage = (error: string | null) => {
    switch (error) {
      case 'CredentialsSignin':
        return 'Invalid email or password. Please try again.'
      case 'Configuration':
        return (
          <div className='space-y-3'>
            <p className='font-medium'>There is a problem with the server configuration.</p>
            <div className='text-sm text-muted-foreground space-y-2'>
              <p>
                The authentication system is missing required environment variables.
              </p>
              <div className='bg-muted p-3 rounded-md space-y-1'>
                <p className='font-medium'>Required variables:</p>
                <ul className='list-disc list-inside space-y-1'>
                  <li><code className='bg-background px-1 rounded'>AUTH_SECRET</code> - Generate with: <code className='bg-background px-1 rounded'>openssl rand -base64 32</code></li>
                  <li><code className='bg-background px-1 rounded'>AUTH_URL</code> - Set to: <code className='bg-background px-1 rounded'>https://godrop-theta.vercel.app</code></li>
                </ul>
              </div>
              <p className='text-xs'>
                Add these in Vercel: Settings → Environment Variables → Add New
              </p>
            </div>
          </div>
        )
      case 'AccessDenied':
        return 'You do not have permission to sign in.'
      case 'Verification':
        return 'The verification token has expired or has already been used.'
      default:
        return 'An error occurred during authentication. Please try again.'
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-background px-4 py-12'>
      <Card className='w-full max-w-md'>
        <CardHeader className='space-y-1'>
          <div className='flex items-center justify-center mb-4'>
            <AlertCircle className='h-12 w-12 text-destructive' />
          </div>
          <CardTitle className='text-2xl font-bold text-center'>Authentication Error</CardTitle>
          <CardDescription className='text-center'>
            {getErrorMessage(error)}
          </CardDescription>
        </CardHeader>
        <CardContent className='space-y-4'>
          <Link href='/auth/signin'>
            <Button className='w-full'>Try Again</Button>
          </Link>
          <Link href='/'>
            <Button variant='outline' className='w-full'>
              Go Home
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}


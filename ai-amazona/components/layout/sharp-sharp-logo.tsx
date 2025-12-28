'use client'

import Link from 'next/link'
import Image from 'next/image'

export function SharpSharpLogo({ className = '' }: { className?: string }) {
  return (
    <Link href='/' className={`flex items-center ${className}`}>
      <Image
        src='/Logo1.png'
        alt='SharpSharp Logo'
        width={200}
        height={60}
        className='h-auto w-auto max-h-12 object-contain'
        priority
      />
    </Link>
  )
}


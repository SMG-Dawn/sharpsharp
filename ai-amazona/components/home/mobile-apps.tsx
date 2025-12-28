'use client'

import Image from 'next/image'

export function MobileApps() {
  return (
    <section className='py-16 bg-gray-50'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <h2 className='text-3xl font-bold text-center mb-12 text-gray-900'>
          Our Apps
        </h2>
        
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto'>
          {/* User App */}
          <div className='bg-white rounded-lg p-6 shadow-sm border border-gray-200'>
            <h3 className='text-lg font-bold text-gray-900 mb-4 text-center'>
              Our User App
            </h3>
            
            {/* Main Logo - Reduced Size */}
            <div className='flex justify-center mb-4'>
              <Image
                src='/Logo1.png'
                alt='SharpSharp Logo'
                width={120}
                height={48}
                className='h-auto w-auto max-h-12 object-contain'
              />
            </div>
            
            {/* Download Buttons - Vertical Layout */}
            <div className='space-y-2 flex flex-col items-center'>
              <a
                href='#'
                onClick={(e) => e.preventDefault()}
                className='block w-32'
              >
                <Image
                  src='/app-store-badger.jpg'
                  alt='Download on the App Store'
                  width={128}
                  height={40}
                  className='w-full h-auto object-contain'
                />
              </a>
              
              <a
                href='#'
                onClick={(e) => e.preventDefault()}
                className='block w-32'
              >
                <Image
                  src='/google-play-store-logo.png'
                  alt='Get it on Google Play'
                  width={128}
                  height={40}
                  className='w-full h-auto object-contain'
                />
              </a>
            </div>
          </div>
          
          {/* Rider App */}
          <div className='bg-white rounded-lg p-6 shadow-sm border border-gray-200'>
            <h3 className='text-lg font-bold text-gray-900 mb-4 text-center'>
              Our Rider App
            </h3>
            
            {/* Main Logo - Reduced Size */}
            <div className='flex justify-center mb-4'>
              <Image
                src='/Logo1.png'
                alt='SharpSharp Logo'
                width={120}
                height={48}
                className='h-auto w-auto max-h-12 object-contain'
              />
            </div>
            
            {/* Download Buttons - Vertical Layout */}
            <div className='space-y-2 flex flex-col items-center'>
              <a
                href='#'
                onClick={(e) => e.preventDefault()}
                className='block w-32'
              >
                <Image
                  src='/app-store-badger.jpg'
                  alt='Download on the App Store'
                  width={128}
                  height={40}
                  className='w-full h-auto object-contain'
                />
              </a>
              
              <a
                href='#'
                onClick={(e) => e.preventDefault()}
                className='block w-32'
              >
                <Image
                  src='/google-play-store-logo.png'
                  alt='Get it on Google Play'
                  width={128}
                  height={40}
                  className='w-full h-auto object-contain'
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


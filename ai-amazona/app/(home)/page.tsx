import Image from 'next/image'
import prisma from '@/lib/prisma'
import { LatestProducts } from '@/components/home/latest-products'
import { MobileApps } from '@/components/home/mobile-apps'
import { parseImages } from '@/lib/utils'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'

async function getLatestProducts() {
  return await prisma.product.findMany({
    take: 8,
    orderBy: {
      createdAt: 'desc',
    },
    include: {
      reviews: true,
    },
  })
}

export default async function HomePage() {
  let latestProducts: Awaited<ReturnType<typeof getLatestProducts>> = []
  try {
    latestProducts = await getLatestProducts()
  } catch (error) {
    console.error('Error fetching products:', error)
    latestProducts = []
  }

  const bannerItems = [
    {
      image: '/images/banner1.jpg',
      title: 'Fast Delivery in Ghana',
      description: 'WE DEY COME, SHARP SHARP! Get your essentials delivered in minutes across Accra and major cities',
    },
    {
      image: '/images/banner2.jpg',
      title: 'Express Shopping',
      description: 'Shop from thousands of products and get same-day delivery',
    },
    {
      image: '/images/banner3.jpg',
      title: 'Free Delivery',
      description: 'Free delivery on orders over GHS 100',
    },
  ]

  return (
    <div className='space-y-8 mt-6'>
      <section className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='relative'>
          <Carousel
            opts={{
              loop: true,
            }}
            className='w-full'
          >
            <CarouselContent>
              {bannerItems.map((item, index) => (
                <CarouselItem key={index}>
                  <div className='relative aspect-[21/9] w-full overflow-hidden rounded-lg'>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className='object-cover'
                      priority={index === 0}
                    />
                    <div className='absolute inset-0 bg-black/20' />
                    <div className='absolute bottom-0 left-0 right-0 p-6 text-white bg-gradient-to-t from-black/60 to-transparent'>
                      <h3 className='text-2xl font-bold mb-2'>{item.title}</h3>
                      <p className='text-sm text-gray-200'>
                        {item.description}
                      </p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className='left-4 md:left-8 bg-white/80 hover:bg-white/90' />
            <CarouselNext className='right-4 md:right-8 bg-white/80 hover:bg-white/90' />
          </Carousel>
        </div>
      </section>

      <LatestProducts products={latestProducts.filter(Boolean).map(product => ({ ...product, images: parseImages(product.images || '[]') }))} />
      
      <MobileApps />
    </div>
  )
}

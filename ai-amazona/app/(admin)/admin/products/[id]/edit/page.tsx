import { redirect, notFound } from 'next/navigation'
import { auth } from '@/auth'
import prisma from '@/lib/prisma'
import { ProductForm } from '@/components/admin/product-form'

type tParams = Promise<{ id: string }>

interface EditProductPageProps {
  params: tParams
}

export default async function EditProductPage({
  params,
}: EditProductPageProps) {
  const session = await auth()

  if (!session?.user || session.user.role !== 'ADMIN') {
    redirect('/')
  }

  const { id } = await params

  const [product, categories] = await Promise.all([
    prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
      },
    }),
    prisma.category.findMany({
      orderBy: {
        name: 'asc',
      },
    }),
  ])

  if (!product) {
    notFound()
  }

  return (
    <div className='space-y-8'>
      <div>
        <h2 className='text-3xl font-bold tracking-tight'>Edit Product</h2>
        <p className='text-muted-foreground'>
          Update product information
        </p>
      </div>

      <ProductForm
        product={{
          id: product.id,
          name: product.name,
          description: product.description,
          price: product.price,
          categoryId: product.categoryId,
          stock: product.stock,
          images: product.images,
        }}
        categories={categories}
      />
    </div>
  )
}



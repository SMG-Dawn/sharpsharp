import { redirect, notFound } from 'next/navigation'
import { auth } from '@/auth'
import prisma from '@/lib/prisma'
import { RiderForm } from '@/components/admin/rider-form'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

type tParams = Promise<{ id: string }>

interface EditRiderPageProps {
  params: tParams
}

export default async function EditRiderPage({ params }: EditRiderPageProps) {
  const session = await auth()

  if (!session?.user || session.user.role !== 'ADMIN') {
    redirect('/')
  }

  const { id } = await params

  const rider = await prisma.rider.findUnique({
    where: { id },
  })

  if (!rider) {
    notFound()
  }

  return (
    <div className='space-y-8'>
      <div>
        <h2 className='text-3xl font-bold tracking-tight'>Edit Rider</h2>
        <p className='text-muted-foreground'>
          Update rider information
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Rider Information</CardTitle>
        </CardHeader>
        <CardContent>
          <RiderForm rider={rider} />
        </CardContent>
      </Card>
    </div>
  )
}



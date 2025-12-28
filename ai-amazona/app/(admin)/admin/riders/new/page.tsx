import { redirect } from 'next/navigation'
import { auth } from '@/auth'
import { RiderForm } from '@/components/admin/rider-form'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default async function NewRiderPage() {
  const session = await auth()

  if (!session?.user || session.user.role !== 'ADMIN') {
    redirect('/')
  }

  return (
    <div className='space-y-8'>
      <div>
        <h2 className='text-3xl font-bold tracking-tight'>Add New Rider</h2>
        <p className='text-muted-foreground'>
          Create a new delivery rider account
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Rider Information</CardTitle>
        </CardHeader>
        <CardContent>
          <RiderForm />
        </CardContent>
      </Card>
    </div>
  )
}



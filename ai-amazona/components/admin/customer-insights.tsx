import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, TrendingUp } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import prisma from '@/lib/prisma'
import { Role } from '@prisma/client'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

async function getCustomerInsights() {
  try {
    const now = new Date()
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)

    // Get all customers
    const allCustomers = await prisma.user.findMany({
      where: { role: Role.USER },
      include: {
        orders: {
          include: {
            items: true,
          },
        },
      },
    })

    // Separate new vs returning customers
    const newCustomers = allCustomers.filter(
      (customer) => customer.createdAt >= thirtyDaysAgo
    )
    const returningCustomers = allCustomers.filter(
      (customer) => customer.createdAt < thirtyDaysAgo
    )

    // Calculate customer revenue
    const customersWithRevenue = allCustomers.map((customer) => {
      const totalRevenue = customer.orders
        .filter((order) => order.status === 'DELIVERED')
        .reduce((sum, order) => sum + order.total, 0)

      return {
        id: customer.id,
        name: customer.name || customer.email,
        email: customer.email,
        totalRevenue,
        orderCount: customer.orders.length,
        createdAt: customer.createdAt,
      }
    })

    // Get top customers by revenue
    const topCustomers = customersWithRevenue
      .sort((a, b) => b.totalRevenue - a.totalRevenue)
      .slice(0, 5)

    return {
      totalCustomers: allCustomers.length,
      newCustomers: newCustomers.length,
      returningCustomers: returningCustomers.length,
      topCustomers,
    }
  } catch (error) {
    console.error('Error fetching customer insights:', error)
    return {
      totalCustomers: 0,
      newCustomers: 0,
      returningCustomers: 0,
      topCustomers: [],
    }
  }
}

export async function CustomerInsights() {
  const insights = await getCustomerInsights()

  const newCustomerPercentage =
    insights.totalCustomers > 0
      ? ((insights.newCustomers / insights.totalCustomers) * 100).toFixed(1)
      : '0'

  return (
    <div className='space-y-4'>
      <Card>
        <CardHeader>
          <CardTitle className='flex items-center gap-2'>
            <Users className='h-5 w-5' />
            Customer Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className='grid grid-cols-3 gap-4'>
            <div className='text-center'>
              <div className='text-2xl font-bold'>{insights.totalCustomers}</div>
              <div className='text-sm text-muted-foreground'>Total</div>
            </div>
            <div className='text-center'>
              <div className='text-2xl font-bold text-green-600'>
                {insights.newCustomers}
              </div>
              <div className='text-sm text-muted-foreground'>New (30d)</div>
            </div>
            <div className='text-center'>
              <div className='text-2xl font-bold'>
                {insights.returningCustomers}
              </div>
              <div className='text-sm text-muted-foreground'>Returning</div>
            </div>
          </div>
          <div className='mt-4 pt-4 border-t'>
            <div className='flex items-center justify-between text-sm'>
              <span className='text-muted-foreground'>New customers</span>
              <span className='font-medium'>{newCustomerPercentage}%</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className='flex items-center gap-2'>
            <TrendingUp className='h-5 w-5' />
            Top Customers by Revenue
          </CardTitle>
        </CardHeader>
        <CardContent>
          {insights.topCustomers.length === 0 ? (
            <div className='text-center py-8 text-muted-foreground'>
              <Users className='h-12 w-12 mx-auto mb-2 opacity-50' />
              <p>No customer data available yet</p>
            </div>
          ) : (
            <div className='space-y-3'>
              {insights.topCustomers.map((customer, index) => (
                <div
                  key={customer.id}
                  className='flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors'
                >
                  <div className='flex items-center gap-3 flex-1'>
                    <div className='flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold'>
                      {index + 1}
                    </div>
                    <div className='flex-1'>
                      <h4 className='font-medium'>{customer.name}</h4>
                      <p className='text-sm text-muted-foreground'>
                        {customer.email}
                      </p>
                    </div>
                  </div>
                  <div className='text-right'>
                    <div className='font-semibold'>
                      {formatCurrency(customer.totalRevenue)}
                    </div>
                    <div className='text-sm text-muted-foreground'>
                      {customer.orderCount} orders
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className='mt-4 pt-4 border-t'>
            <Link href='/admin/customers'>
              <Button variant='ghost' className='w-full'>
                View All Customers
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


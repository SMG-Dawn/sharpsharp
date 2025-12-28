export function ProductLoading() {
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6'>
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className='space-y-4 animate-pulse'>
          <div className='aspect-square w-full rounded-lg bg-muted' />
          <div className='space-y-2'>
            <div className='h-4 w-3/4 bg-muted rounded' />
            <div className='h-4 w-1/2 bg-muted rounded' />
            <div className='h-6 w-1/3 bg-muted rounded' />
          </div>
        </div>
      ))}
    </div>
  )
}



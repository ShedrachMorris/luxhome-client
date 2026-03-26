import Link from 'next/link'
import React from 'react'

const FooterEnd = () => {
  return (
    <div className='bg-[#F4A236] rounded-4xl mx-15 px-20 py-40 mt-20 text-center text-white'>
<main className='flex items-center justify-between '>
<div className=' w-112.5 items-left'>
  <h1 className='text-4xl font-bold'>List your property and start earning</h1>
  <p>Join 2400+ hosts earning from their properties on LuxHomes. Setup takes under 10 minutes</p>
</div>
<div className='flex gap-3 '>
  <Link href="/list-property" className='bg-white text-[#F4A236] px-6 py-2 rounded-full '>
    List Your Property
  </Link>
  <Link href="#about" className='bg-white/50 text-white  border border-[white/50] px-6 py-2 rounded-full '>
    Learn More
  </Link>
  
</div>
</main>

    </div>
  )
}

export default FooterEnd
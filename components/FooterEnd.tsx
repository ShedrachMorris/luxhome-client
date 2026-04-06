import Link from 'next/link'
import React from 'react'
import Button from './button'

const FooterEnd = () => {
  return (
    <div className='bg-[#1E3A8A] rounded-4xl mx-15 px-20 py-40 mt-20 text-center text-white'>
<main className='flex items-center justify-between '>
<div className=' w-112.5 items-left'>
  <h1 className='text-4xl font-bold'>List your property and start earning</h1>
  <p>Join 2400+ hosts earning from their properties on LuxHomes. Setup takes under 10 minutes</p>
</div>
<div className='flex gap-3 '>
  <Button variant="outline" className=' text-semi-bold hover:bg-white/50 transition hover:text-white duration-300'>
  <Link href="/list-property " > 
    List Your Property
  </Link>
  </Button>
  <Link href="#about" className='bg-white/50 text-white  border border-[white/50] px-6 py-2 rounded-md text-sm flex items-center gap-2 hover:bg-[#1E3A8A] transition duration-300'>
    Learn More
  </Link>
  
</div>
</main>

    </div>
  )
}

export default FooterEnd
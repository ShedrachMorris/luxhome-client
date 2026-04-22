"use client";

import Link from 'next/link'
import React from 'react'
import Button from './button'
import { useAuthStore } from "@/store/authStore"

const FooterEnd = () => {
  const { user } = useAuthStore();

  return (
    <div className='bg-[#1E3A8A] rounded-2xl md:rounded-3xl mx-4 md:mx-10 lg:mx-auto lg:max-w-7xl px-6 sm:px-10 md:px-20 py-16 md:py-24 mt-20 text-white'>
      <main className='flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-6'>
        <div className='w-full max-w-lg text-center lg:text-left'>
          <h1 className='text-3xl md:text-4xl font-bold mb-4'>List your property and start earning</h1>
          <p className="text-sm md:text-base text-gray-200">Join 2400+ hosts earning from their properties on LuxHomes. Setup takes under 10 minutes</p>
        </div>
        <div className='flex flex-wrap items-center justify-center lg:justify-start gap-4'>
          <Button variant="outline" className=' text-semi-bold hover:bg-white/50 transition hover:text-white duration-300'>
            <Link href={user ? "/list-property" : "/signup"} >
              {user ? "List Your Property" : "Create an Account"}
            </Link>
          </Button>


        </div>
      </main>

    </div>
  )
}

export default FooterEnd
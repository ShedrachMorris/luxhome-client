import Image from 'next/image';
import Button from './button';
import NavLink from './NavLink';
import { Facebook, FacebookIcon, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className='mt-20 flex flex-col items-center justify-center text-center gap-8 px-4 w-full max-w-7xl mx-auto'>
      <Image src="/logo.png" alt="Logo" width={150} height={50} className="mb-2 w-[150px] h-auto object-contain" />
      
      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md"> 
        <input
          type="email"
          placeholder="Enter your email"
          className="px-6 py-3 border border-gray-300 rounded-lg flex-1 w-full"
        />
        <Button variant="primary" className="whitespace-nowrap w-full sm:w-auto">
          Subscribe
        </Button>
      </div>

      <section className='flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-4 w-full'>
        <NavLink href="/" label="Home" />
        <NavLink href="/#about" label="About" />
        <NavLink href="/#services" label="Services" />
        <NavLink href="/#faqs" label="FAQs" />
      </section>

      <hr className="border-[#535353] my-6 w-full max-w-5xl" />

      <section className='flex flex-col md:flex-row w-full max-w-5xl justify-between items-center pb-10 gap-6'>
        {/* Copyright - Show first on desktop but bottom on mobile for better UX if we use flex-col-reverse, but sticking to standard flow */}
        <div className='flex flex-wrap justify-center gap-3 text-xs w-full md:w-auto order-2 md:order-1'>
          <Button variant='primary' className="w-full sm:w-auto">
            English
          </Button>
          <Button variant='ghost' className="w-full sm:w-auto">
            Arabic
          </Button>
          <Button variant='ghost' className="w-full sm:w-auto">
            French
          </Button>
        </div>

        <div className='flex items-center justify-center gap-6 w-full md:w-auto order-1 md:order-2'>
          <FacebookIcon size={20} className="cursor-pointer hover:text-[#1E3A8A] transition" />
          <Instagram size={20} className="cursor-pointer hover:text-[#1E3A8A] transition" />
          <Linkedin size={20} className="cursor-pointer hover:text-[#1E3A8A] transition" />
        </div>

        <div className='text-xs text-[#535353] text-center w-full md:w-auto order-3'>
          Non Copyrighted © 2022 Upload by rich technologies
        </div>
      </section>
    </footer>
  )
}
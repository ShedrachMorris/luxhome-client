import Image from 'next/image';
import Button from './button';
import  NavLink from './NavLink';
import { Facebook, FacebookIcon, Instagram, Linkedin } from 'lucide-react';
export default function Footer() {
  return ( 
    <div className='mt-20 flex flex-col items-center justify-center text-center gap-6 px-4 max-w-7xl mx-auto'>
      <Image src="/logo.png" alt="Logo" width={150} height={50} className="mb-2" />
      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md"> <input
        type="email"
        placeholder="Enter your email"
        className="px-6 py-3 border border-gray-300 rounded-lg flex-1"
      />
      <Button variant="primary" className="whitespace-nowrap w-full sm:w-auto">
        Subscribe
      </Button></div>
     
      <section className='flex flex-wrap items-center justify-center gap-4 mt-2'>
        <NavLink href="/" label="Home" />
        <NavLink href="/about" label="About" />
        <NavLink href="/services" label="Services" />
        <NavLink href="/contact" label="Contact" />
        <NavLink href="/contact" label="Get in Touch" />
        <NavLink href="/faqs" label="FAQs" />
      </section>

        <hr className="border-[#535353] my-4 w-full max-w-5xl" />

     <section className='flex flex-col md:flex-row w-full max-w-5xl justify-between items-center pb-10 gap-6 md:gap-4'>
      <div className='flex flex-wrap justify-center gap-3 text-xs '>
        <Button variant='primary'>
          English
        </Button>
        <Button variant='ghost'>
         Arabic
        </Button>
        <Button variant='ghost'>
         French
        </Button>
      </div>
      <div className='flex items-center justify-center gap-4'>
        
        <FacebookIcon size={18}/>
        <Instagram size={18} />
       <Linkedin  size={18}/>
      </div>
      <div className='text-xs text-[#535353] text-center'>
       Non Copyrighted © 2022 Upload by rich technologies 
      </div>
     </section>
    
    </div>
        
    
  )}
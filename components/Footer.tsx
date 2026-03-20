import Image from 'next/image';
import Button from './button';
import  NavLink from './NavLink';
import { Facebook, FacebookIcon, Instagram, Linkedin } from 'lucide-react';
export default function Footer() {
  return ( 
    <div className='mt-20 flex flex-col items-center justify-center text-center  gap-4  '>
      <Image src="/logo.png" alt="Logo" width={150} height={50} className="mb-4" />
      <div> <input
        type="email"
        placeholder="Enter your email"
        className=" px-6 py-3 border border-gray-300 mr-3 rounded-lg "
      />
      <Button variant="primary" >
        Subscribe
      </Button></div>
     
      <section className='flex items-center gap-4'>
        <NavLink href="/" label="Home" />
        <NavLink href="/about" label="About" />
        <NavLink href="/services" label="Services" />
        <NavLink href="/contact" label="Contact" />
        <NavLink href="/contact" label="Get in Touch" />
        <NavLink href="/faqs" label="FAQs" />
      </section>

        <hr className="border-[#535353] mb-3  w-full max-w-5xl" />

     <section className='flex w-full max-w-5xl justify-between items-center pb-10 '>
      <div className='flex gap-3 text-xs '>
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
      <div className='flex gap-4'>
        
        <FacebookIcon size={18}/>
        <Instagram size={18} />
       <Linkedin  size={18}/>
      </div>
      <div className='text-xs text-[#535353]'>
       Non Copyrighted © 2022 Upload by rich technologies 
      </div>
     </section>
    
    </div>
        
    
  )}
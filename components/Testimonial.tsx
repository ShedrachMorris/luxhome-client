
import Image from 'next/image'
const Testimonial = () => {
  return (
    <div className="bg-[#1E3A8A] p-20 text-white">
      <div className=" text-center">
        <p className="">Testimonials</p>
        <h1 className="font-bold text-4xl py-10">
          Trusted by Homebuyers and Investors
        </h1>
      </div>
      <section className='flex flex-col gap-4 items-center  md:flex-row'>
        <div >
          <Image src="/house3.jpg" alt="house" width={613} height={565} className='rounded-lg' />
        </div>
        <div>
          <p className='w-full mb-3'>
            Finding a home used to fell stressful, but luxhome made it simple. Their recommendations matched exactly what i was looking for.
          
          </p>
          <div className='flex gap-2 items-center '>
            <div className='rounded-full '>
              <Image src="/profile.png" alt="profile" width={50} height={50} className='rounded-full' /></div>
            <div> <p>Sandra Daniel</p>
            <Image src="/rate.png" alt="star" width={50} height={50} /></div>
           
          </div>
        </div>
        <div>
          <Image src="/house2.jpg" alt="house" width={613} height={565} className='rounded-lg' />
        </div>
      </section>
    </div>
  )
}

export default Testimonial

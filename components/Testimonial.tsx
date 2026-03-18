"use client"
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import Image from 'next/image'


const testimonials = [
  {
    id: 1,
    text: "Finding a home used to feel stressful, but Luxehomes made it simple. Their recommendations matched exactly what I was looking for.",
    name: "Tobi Daniel",
    profileImg: "/profile.png",
    rateImg: "/rate.png",
    leftImg: "/house3.jpg",
    rightImg: "/house2.jpg",
  },
  {
    id: 2,
    text: "The experience of buying our first home was incredible. The team guided us through every step and made sure we got the best deal.",
    name: "Sandra Smith",
    profileImg: "/profile.png",
    rateImg: "/rate.png",
    leftImg: "/house3.jpg",
    rightImg: "/house2.jpg",
  },
  {
    id: 3,
    text: "As an investor, I need reliable data and great properties. They delivered on both fronts, exceeding my expectations and securing a great ROI.",
    name: "Michael Johnson",
    profileImg: "/profile.png",
    rateImg: "/rate.png",
    leftImg: "/house3.jpg",
    rightImg: "/house2.jpg",
  }
];

const Testimonial = () => {
  return (
    <div className="bg-[#1E3A8A] py-16 px-4 md:px-10 text-white relative">
      <div className="text-center mb-10">
        <p className="text-sm font-medium">Testimonials</p>
        <h1 className="font-bold text-3xl md:text-4xl mt-2 mb-8">
          Trusted by Homebuyers and Investors
        </h1>
      </div>
      <Swiper
        spaceBetween={50}
        slidesPerView={1}
        loop={true}
        pagination={{
          clickable: true,
        }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        modules={[Pagination, Autoplay]}
        className="w-full max-w-7xl mx-auto pb-16"
      >
        {testimonials.map((testimonial, i) => (
          <SwiperSlide key={testimonial.id}>
            <section className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 h-full">


              <div className="w-full md:w-[35%] rounded-2xl overflow-hidden aspect-[4/3] md:aspect-auto md:h-[450px] relative">
                <Image src={testimonial.leftImg} alt="house left" fill className="object-cover" />
              </div>


              <div className="w-full md:w-[30%] flex flex-col justify-center px-4">
                <p className="text-lg md:text-xl font-light leading-relaxed mb-6">
                  {testimonial.text}
                </p>
                <div className="flex gap-4 items-center">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden">
                    <Image
                      src={testimonial.profileImg}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-lg">{testimonial.name}</p>
                    <div className="relative w-20 h-4 mt-1">
                      <Image src={testimonial.rateImg} alt="rating stars" fill className="object-contain object-left" />
                    </div>
                  </div>
                </div>
              </div>


              <div className="w-full md:w-[35%] rounded-2xl overflow-hidden hidden md:block aspect-auto md:h-[450px] relative">
                <Image src={testimonial.rightImg} fill className="object-cover" alt='' />
              </div>

            </section>
          </SwiperSlide>
        ))}
      </Swiper>


      <style dangerouslySetInnerHTML={{
        __html: `
        .swiper-horizontal > .swiper-pagination-bullets {
          bottom: 10px !important;
        }
        .swiper-pagination-bullet {
          background-color: rgba(255, 255, 255, 0.5) !important;
          opacity: 1 !important;
          width: 10px !important;
          height: 10px !important;
        }
        .swiper-pagination-bullet-active {
          background-color: white !important;
        }
      `}} />
    </div>
  )
}

export default Testimonial

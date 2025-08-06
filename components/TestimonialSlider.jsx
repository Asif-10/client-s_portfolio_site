

const testimonialData = [
  {
    image: '/t-avt-1.png',
    name: 'Sarah Johnson',
    position: 'Customer',
    message:
      'Working with Mansoor Tariq was an absolute pleasure! He has an incredible eye for detail and a deep understanding of modern web technologies. The website he built for my business is not only stunning but also highly functional and user-friendly. Highly recommended!" – Sarah Johnson, Business Owner',
  },
  {
    image: '/t-avt-2.png',
    name: 'Jane Doe',
    position: 'Customer',
    message:
      "Mansoor Tariq is a genius when it comes to web development! He took my vague ideas and turned them into a sleek, high-performing website that exceeded my expectations. If you're looking for a top-notch developer, look no further! – Jane Doe, Startup Founder"
  },
  {
    image: '/t-avt-3.png',
    name: 'Jhon Doe',
    position: 'Customer',
    message:
      "I can't thank Mansoor Tariq enough for his outstanding work on my portfolio website. His expertise in React, Tailwind CSS, and animations made my site visually stunning and incredibly smooth to navigate. An exceptional developer! – James McGill, Designer",
  },
];

import {Swiper, SwiperSlide} from "swiper/react"
import {Navigation, Pagination} from "swiper"
import {FaQuoteLeft} from "react-icons/fa"
import Image from "next/image";

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'





const TestimonialSlider = () => {
  return (
    <div className="">
      <Swiper
  navigation={true}
  pagination={{ clickable: true }}
  modules={[Navigation, Pagination]}
  className=" h-[470px] md:[550px] lg:h-[350px] md:w-[90%] relative"
>
  {testimonialData.map((person, index) => (
    <SwiperSlide key={index}>
      <div className="flex flex-col items-center md:flex-row gap-x-8 h-full px-16">
        {/*Avatar, Name , Position*/}
        <div className="w-full max-w-[300px] flex flex-col lg:justify-center items-center relative mx-auto lg:mx-0">
          <div className="flex flex-col justify-center text-center">
            {/*Avatar*/}
            <div className="mb-2 mx-auto">
              <Image src={person.image} alt="" width={100} height={100}/>
            </div>
            {/*Name*/}
            <div className="text-lg">{person.name}</div>
            {/*Position*/}
            <div className="text-[12px] uppercase font-extralight tracking-widest ">
              {person.position}
            </div>
          </div>
        </div>
        {/*Quote & Message*/}
        <div className="flex-1 flex flex-col justify-center before:w-[1px] relative lg:pl-20">
          {/*Quote Icon*/}
          <div className="mb-4 ">
            <FaQuoteLeft className="text-4xl lg:text-6xl text-white/20  mx-auto md:mx-0"/>
          </div>
          {/*Message*/}
          <div className="lg:text-lg text-center md:text-left px-3">
            {person.message}
          </div>
        </div>
      </div>
    </SwiperSlide>
  ))}
</Swiper>

    </div>
  );
};

export default TestimonialSlider;


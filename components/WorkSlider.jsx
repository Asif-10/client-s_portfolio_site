// data
const workSlides = {
  slides: [
    {
      images: [
        {
          title: 'title',
          path: '/Project1.PNG',
          link:"https://www.caresolace.org/"
        },
        {
          title: 'title',
          path: '/Project2.PNG',
          link:"https://maplehr.io/"
        },
        {
          title: 'title',
          path: '/Project3.PNG',
          link:"https://www.bulkexchange.com/landing"
        },
        {
          title: 'title',
          path: '/Project4.PNG',
          link:"https://www.nameburg.com/"
        },
        
      ],
    },
    {
      images: [
        {
          title: 'title',
          path: '/Project1.PNG',
          link:"https://www.caresolace.org/"
        },
        {
          title: 'title',
          path: '/Project2.PNG',
          link:"https://maplehr.io/"
        },
        {
          title: 'title',
          path: '/Project3.PNG',
          link:"https://www.bulkexchange.com/landing"
        },
        {
          title: 'title',
          path: '/Project4.PNG',
        },
      ],
    },
  ],
};


import {Swiper, SwiperSlide} from "swiper/react"
import { Pagination} from "swiper"
import {BsArrowRight} from "react-icons/bs"
import Image from "next/image";

import 'swiper/css'
import 'swiper/css/free-mode'
import 'swiper/css/pagination'





const WorkSlider = () => {
  return (
    <div className="">
      <Swiper
        spaceBetween={10}
        pagination={{ clickable: true }}
        modules={[Pagination]}
        className="h-[280px] sm:h-[480px]"
      >
        {workSlides.slides.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="grid grid-cols-2 grid-rows-2 gap-4 cursor-pointer">
              {item.images.map((image, imgIndex) => (
                <div
                  className="relative rounded-lg overflow-hidden flex items-center justify-center group"
                  key={imgIndex}
                >
                  <a
                    href={image.link} // Make image clickable
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center relative overflow-hidden group"
                  >
                    {/* Image */}
                    <Image
                      src={image.path}
                      width={500}
                      height={300}
                      alt={image.title}
                    />

                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#e838cc] to-[#4a22bd] opacity-0 group-hover:opacity-80 transition-all duration-700"></div>

                    {/* Title */}
                    <div className="absolute bottom-0 translate-y-full group-hover:-translate-y-10 group-hover:lg:-translate-y-20 transition-all duration-300">
                      <div className="flex items-center gap-x-2 text-[13px] tracking-[0.2em]">
                        <div className="delay-100">Live</div>
                        <div className="translate-y-[500%] group-hover:translate-y-0 transition-all duration-300 delay-150">
                          {image.title}
                        </div>
                        <div className="text-xl translate-y-[500%] group-hover:translate-y-0 transition-all duration-300 delay-200">
                          <BsArrowRight />
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default WorkSlider;


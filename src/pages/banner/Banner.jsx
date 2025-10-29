import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

import pet1 from '../../assets/img (1).avif';
import pet2 from '../../assets/img (3).avif';
import pet3 from '../../assets/img (4).avif';
import pet4 from '../../assets/img (6).avif';
import pet5 from '../../assets/img (10).avif';

const Banner = () => {
  const images = [pet1, pet2, pet3, pet4, pet5];

  return (
    <div className=" h-[600px] flex items-center justify-center">
      <Swiper
        modules={[Autoplay, EffectCoverflow, Pagination]}
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        slidesPerView="auto"
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        loop={true}
        className="w-[90%] rounded-xl"
      >
        {images.map((img, i) => (
          <SwiperSlide key={i} className="w-[500px]">
            <img
              src={img}
              alt=""
              className=" w-5xl mx-auto h-[550px] object-cover rounded-xl"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banner;

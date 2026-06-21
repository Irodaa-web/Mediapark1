"use client"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination } from "swiper/modules";
import 'swiper/css';
import "swiper/css/navigation";
import "swiper/css/pagination";

import { FaArrowRight } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";

export default function Slider() {

    return (
        <div className="w-full flex flex-col lg:flex-row lg:justify-around  mt-20 relative ">

            {/* 1-SWIPER */}
            <div className="relative w-full lg:w-[60%] ">

                <button className="slider1-prev absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white border p-3 rounded-full">
                    <FaArrowLeft size={24} />
                </button>

                <button className="slider1-next absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white border p-3 rounded-full">
                    <FaArrowRight size={24} />
                </button>

                <Swiper
                    slidesPerView={1}
                    modules={[Navigation, Autoplay]}
                    navigation={{
                        prevEl: ".slider1-prev",
                        nextEl: ".slider1-next",
                    }}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    loop={true}
                    className="h-[300px] rounded-2xl"
                >
                    <SwiperSlide>
                        <img src="/slide/photo1.webp" alt="" className="w-full h-full" />
                    </SwiperSlide>

                    <SwiperSlide>
                        <img src="/slide/photo2.webp" alt="" className="w-full h-full" />
                    </SwiperSlide>

                    <SwiperSlide>
                        <img src="/slide/photo3.webp" alt="" className="w-full h-full" />
                    </SwiperSlide>

                    <SwiperSlide>
                        <img src="/slide/photo4.webp" alt="" className="w-full h-full" />
                    </SwiperSlide>
                </Swiper>
            </div>

            {/* 2-SWIPER */}
            <div className="relative w-full lg:w-[30%] h-[300px] rounded-2xl overflow-hidden ">

                <Swiper
                    slidesPerView={1}
                    modules={[Navigation, Pagination, Autoplay]}
                    navigation={{
                        prevEl: ".slider2-prev",
                        nextEl: ".slider2-next",
                    }}
                    pagination={{
                        el: ".slider2-pagination",
                        clickable: true,
                    }}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    loop={true}
                    className="h-full"
                >
                    <SwiperSlide>
                        <img src="/slide2/photo1.webp" alt="error" className="w-full h-full" />
                    </SwiperSlide>

                    <SwiperSlide>
                        <img src="/slide2/photo2.webp" alt="error" className="w-full h-full" />
                    </SwiperSlide>

                    <SwiperSlide>
                        <img src="/slide2/photo3.webp" alt="error" className="w-full h-full" />
                    </SwiperSlide>

                    <SwiperSlide>
                        <img src="/slide2/photo4.webp" alt="error" className="w-full h-full" />
                    </SwiperSlide>

                    <SwiperSlide>
                        <img src="/slide2/photo5.webp" alt="error" className="w-full h-full" />
                    </SwiperSlide>
                </Swiper>

                {/* Pastdagi boshqaruv paneli */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-4 px-4 py-2 rounded-full">

                    <button className="slider2-prev">
                        <FaArrowLeft size={18} />
                    </button>

                    <div className="slider2-pagination"></div>

                    <button className="slider2-next">
                        <FaArrowRight size={18} />
                    </button>

                </div>
            </div>
        </div>

    )
}
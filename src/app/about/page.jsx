"use client"
import Link from 'next/link';
import { useState } from 'react';
import { RiHandHeartLine } from "react-icons/ri";
import { IoMdContacts } from "react-icons/io";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaArrowLeftLong } from "react-icons/fa6";
import { FaPlay } from "react-icons/fa";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import Contact from "../components/Contact.jsx"


export default function page() {
    const [language, setLanguage] = useState("uz");
    const [open, setOpen] = useState(false)

    const [activeImages, setActiveImages] = useState({});



    const card = [
        { id: 1, name: "10 yil", title: "Siz ishonishingiz mumkin boʻlgan tajriba" },
        { id: 2, name: "35 ta", title: "butun mamlakat boʻylab savdo nuqtalari." },
        { id: 3, name: "200+", title: "Siz ishonadigan brend mahsulotlari mavjud" },
        { id: 4, name: "38 900 m²", title: "Doʻkonlarning umumiy maydoni" },
    ];

    const card1 = [
        { id: 1, name: "Qulaylikka intilish", title: "Biz har bir kichik detalda sizning qulayligingiz haqida qayg'uramiz. Mediapark siz va oilangiz uchun turli xil mahsulotlarni taqdim etadi. Xarid qilgan mahsulotingiz sizga uzoq vaqt davomida  va ishonchli xizmat qilishi uchun tovarning sifatiga alohida e'tibor qaratamiz. Do'konlarimiz esa xarid qilish paytida o'zingizni qulay his qilishingiz uchun yaratilgan va jamoamiz har doim sizga yordam berishga tayyor.", icon: RiHandHeartLine },
        { id: 2, name: " Doimiy o'sish (Sifat ma'nosida yaxshirog'iga intilish)", title: "Biz har bir kichik detalda sizning qulayligingiz haqida qayg'uramiz. Mediapark siz va oilangiz uchun turli xil mahsulotlarni taqdim etadi. Xarid qilgan mahsulotingiz sizga uzoq vaqt davomida  va ishonchli xizmat qilishi uchun tovarning sifatiga alohida e'tibor qaratamiz. Do'konlarimiz esa xarid qilish paytida o'zingizni qulay his qilishingiz uchun yaratilgan va jamoamiz har doim sizga yordam berishga tayyor.", icon: RiHandHeartLine },
        { id: 3, name: "Qiziquvchanlik ", title: "Biz har bir kichik detalda sizning qulayligingiz haqida qayg'uramiz. Mediapark siz va oilangiz uchun turli xil mahsulotlarni taqdim etadi. Xarid qilgan mahsulotingiz sizga uzoq vaqt davomida  va ishonchli xizmat qilishi uchun tovarning sifatiga alohida e'tibor qaratamiz. Do'konlarimiz esa xarid qilish paytida o'zingizni qulay his qilishingiz uchun yaratilgan va jamoamiz har doim sizga yordam berishga tayyor.", icon: IoMdContacts },
    ];
    const mukofot1 = [
        { id: 1, name: "“BREND 2021” mukofoti", title: "“Chakana savdo. Maishiy texnika doʻkonlari” nominatsiyasi gʻolibi ", img: ["/mukofot/photo1.png", "/mukofot/photo11.png"], year: "2021" },
        { id: 2, name: "“TAF! 2022” mukofoti", title: "“Milliy qadriyatlardan foydalanilgan kampaniya” nominatsiyasi ", img: ["/mukofot/photo2.png"], year: "2022" },
        { id: 3, name: "“Brend 2019” mukofoti", title: "“Isteʼmolchilar tanlovi” nominatsiyasi gʻolibi ", img: ["/mukofot/photo3.png"], year: "2019" },
        { id: 4, name: "“BREND 2021” mukofoti", title: "“Chakana savdo. Maishiy texnika doʻkonlari” nominatsiyasi gʻolibi ", img: ["/mukofot/photo4.png", "/mukofot/photo44.png"], year: "2021" },
        { id: 5, name: "“TAF! 2022” mukofoti", title: "“Milliy qadriyatlardan foydalanilgan kampaniya” nominatsiyasi ", img: ["/mukofot/photo5.png", "/mukofot/photo55.png"], year: "2022" },
        { id: 6, name: "“Brend 2019” mukofoti", title: "“Isteʼmolchilar tanlovi” nominatsiyasi gʻolibi ", img: ["/mukofot/photo6.png", "/mukofot/photo66.png"], year: "2019" },
    ];
    const all = [
        { id: 1, name: "“BREND 2021” mukofoti", title: "“Chakana savdo. Maishiy texnika doʻkonlari” nominatsiyasi gʻolibi ", img: "/mukofot/photo4.png", year: "2021" },
        { id: 2, name: "“Brend 2019” mukofoti", title: "“Isteʼmolchilar tanlovi” nominatsiyasi gʻolibi ", img: "/mukofot/photo6.png", year: "2019" },
    ];
    const brend = [
        { id: 1, img: "/brendlar/photo1.webp" },
        { id: 2, img: "/brendlar/photo2.png" },
        { id: 3, img: "/brendlar/photo3.webp" },
        { id: 4, img: "/brendlar/photo4.webp" },
        { id: 5, img: "/brendlar/photo5.png" },
        { id: 6, img: "/brendlar/photo6.png" },
        { id: 7, img: "/brendlar/photo7.webp" },
        { id: 8, img: "/brendlar/photo8.png" },
        { id: 9, img: "/brendlar/photo9.webp" },
        { id: 10, img: "/brendlar/photo10.webp" },
        { id: 11, img: "/brendlar/photo11.webp" },
        { id: 12, img: "/brendlar/photo12.png" },
        { id: 13, img: "/brendlar/photo13.png" },
    ];


    return (
        <div className='bg-gray-100'>
            <style>{`
        nav {
          display: none;
        }
      `}</style>
            <div className="bg-[url('/about/About.jpg')] bg-cover bg-center min-h-screen -ml-3 border">
                <div className='w-full flex justify-between px-10 mt-8'>
                    <Link href="/" className="text-[25px] font-bold  text-white">MEDIAPARK</Link>
                    <div className="flex w-24 h-10  bg-white/30 rounded-lg p-1">
                        <button
                            onClick={() => setLanguage("uz")}
                            className={`flex-1 rounded-md  transition ${language === "uz"
                                ? "bg-white shadow"
                                : "bg-transparent"
                                }`}
                        >
                            UZ
                        </button>

                        <button
                            onClick={() => setLanguage("ru")}
                            className={`flex-1 rounded-md transition ${language === "ru"
                                ? "bg-white shadow"
                                : "bg-transparent"
                                }`}
                        >
                            RU
                        </button>
                    </div>
                </div>
            </div>
            <div className='bg-white  w-[99%] ml-[0.5%] rounded-xl border border-white mt-10 pb-15'>
                <div className='w-full pl-13 pr-7 mt-20'>
                    <h1 className='text-5xl font-bold'>Biz siz uchun qulaylik yaratamiz!</h1><br />
                    <p>Biz 2015-yilda Oʻzbekistonda eng keng turdagi mahsulotlarni taklif qiluvchi birinchi doʻkonlar tarmogʻi sifatida ochildik.</p><br /><br />
                    <h1 className='text-5xl font-bold'>Biz haqimizda</h1><br />
                    <p>Mediapark - maishiy texnika sohasida Oʻzbekistonning yetakchi doʻkonlar tarmogʻi hisoblanadi. U 2015-yilda Oʻzbekistondagi birinchi doʻkonlar tarmogʻi sifatida oʻz faoliyatini boshlagan. Kompaniyamiz bugungacha millionlab yurtdoshlarimizga sifatli va hamyonbop mahsulotlarni yetkazib bergan va bu ishda davom etmoqda. Bizning 38 ta filialimiz mavjud boʻlib, ular orqali doimiy oflayn va onlayn savdolar yoʻlga qoʻyilgan.Kompaniyamizning shiori - ishonchlilik, qulaylik va yetakchilik. Biz maishiy texnika va elektronika sohasida insonlarga chin hamkor boʻla olamiz. Biz mijozlarimiz va hamkorlarimizga maishiy texnika va elektronikaning keng assortimentini taqdim etamiz. Doʻkonlarimizda 200 dan ortiq brendlar tomonidan ishlab chiqarilgan 21 000 dan ortiq turdagi tovarlar mavjud.Kompaniyamiz oʻz oldiga biznesni rivojlantirish bilan birga mijozlarga sifatli mahsulot yetkazib berish va ular uchun qulay muhitni yaratish maqsadlarini qoʻygan.</p>
                </div>

                <div className='grid lg:grid-cols-4 md:grid-cols-2 gap-5 w-full mt-10  px-13  '>
                    {card.map((item) => {
                        return (
                            <div key={item.id} className='border border-gray-200 pl-5 rounded-xl  py-7 '>
                                <p className='font-bold text-4xl '>{item.name}</p><br />
                                <p className='text-gray-600 '>{item.title}</p>
                            </div>
                        )
                    })}
                </div>

                <div className="w-[92%] ml-[4%] rounded-xl mt-17 relative flex flex-col lg:flex-row">
                    {/* Chap blok */}
                    <div className="rounded-xl p-8 lg:p-15 w-full lg:w-[34.5%] bg-[url('/about/Background.png')] bg-cover bg-center">

                        <p className='text-blue-950 text-5xl font-bold'><span>21 000</span> <span className='text-red-600'>+</span></p><br />
                        <p className='text-gray-600'>Biz sizga do'konlarimizda 21<br /> 000 ta mahsulotning katta <br />tanlovini taqdim etamiz.</p>
                        <div className='flex mt-15'>
                            <div className='w-12 h-12 rounded-full bg-pink-300 border-3 border-white overflow-hidden'>
                                <img src="/about/user1.png" alt="error" className='w-10 h-11  ml-1 mt-1 ' /></div>
                            <div className='w-12 h-12 rounded-full bg-pink-300 border-3 border-white overflow-hidden -ml-3'>
                                <img src="/about/user2.png" alt="error" className='w-10 h-11  ml-1 mt-1 ' /></div>
                            <div className='w-12 h-12 rounded-full bg-pink-300 border-3 border-white overflow-hidden -ml-3'>
                                <img src="/about/user3.png" alt="error" className='w-10 h-11  ml-1 mt-1 ' /></div>
                            <div className='w-12 h-12 rounded-full bg-pink-300 border-3 border-white overflow-hidden -ml-3'>
                                <img src="/about/user4.png" alt="error" className='w-10 h-11  ml-1 mt-1 ' /></div>
                            <div className='w-12 h-12 rounded-full bg-pink-300 border-3 border-white overflow-hidden -ml-3'>
                                <img src="/about/user5.png" alt="error" className='w-10 h-11  ml-1 mt-1 ' /></div>
                        </div>
                    </div>

                    <div className="w-full lg:w-[65%] relative">
                        <img src="/about/About1.jpg"
                            alt="error"
                            className="w-full h-full object-cover rounded-xl" />
                    </div>

                    <button
                        className="
                           lg:hidden
                           w-16 h-16
                           bg-red-600
                           rounded-full
                           border-4 border-white
                           absolute
                           left-1/2
                           top-1/2
                           -translate-x-1/2
                           -translate-y-1/2
                            "
                        onClick={() =>
                            window.open(
                                'https://youtu.be/EPvr2krq6F8?si=9XTwtp41HuIQ6bMK',
                                '_blank'
                            )
                        }
                    >
                        <FaPlay className="text-white text-2xl mx-auto" />
                    </button>


                {/* Desktop uchun */}
                <button
                    className="
      hidden lg:block
      w-23 h-23
      bg-red-600
      rounded-full
      absolute
      top-1/2
      left-[34.5%]
      -translate-x-1/2
      -translate-y-1/2
      border-4 border-white
    "
                    onClick={() =>
                        window.open(
                            'https://youtu.be/EPvr2krq6F8?si=9XTwtp41HuIQ6bMK',
                            '_blank'
                        )
                    }
                >
                    <FaPlay className="text-white text-4xl ml-7" />
                    <p className="absolute text-white text-5xl left-40 top-5 font-bold whitespace-nowrap">
                        Biz qanday ishlayapmiz?
                    </p>
                </button>
                </div>
                </div>

            <div className='w-[99%] ml-[0.5%] bg-white rounded-xl  pb-10 mt-4'>
                <p className='text-blue-950 font-bold text-center text-5xl pt-15'>Qadriyatlar</p><br /><br />
                <div className='grid lg:grid-cols-3   w-[92%] ml-[4%] gap-5'>
                    {card1.map((item) => {
                        const Icon = item.icon
                        return (
                            <div key={item.id} className='border border-gray-300 rounded-xl text-center p-5'>
                                <Icon className="text-red-600 text-5xl ml-[43%] " />
                                <p className='text-2xl font-bold text-blue-950 mt-10'>{item.name}</p><br />
                                <p className='text-gray-600'>{item.title}</p>
                            </div>
                        )
                    })}
                </div>

            </div>

            <div className='w-[99%] ml-[0.5%] bg-white rounded-xl  mt-4'>
                <p className='text-blue-950 font-bold text-center text-5xl pt-15'>Mukofotlar</p><br /><br />

                <div className="grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-[90%] ml-[5%] gap-20">
                    {mukofot1.map((item) => {
                        const activeIndex = activeImages[item.id] || 0;

                        return (
                            <div key={item.id}>

                                {/* IMAGE WRAPPER */}
                                <div className="relative">
                                    <img
                                        src={item.img[activeIndex]}
                                        alt="error"
                                        className="rounded-sm w-full opacity-100 transition-all duration-3000 ease-in-out h-70"
                                    />

                                    {/* INDICATORS */}
                                    {item.img.length > 1 && (
                                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
                                            {item.img.map((_, index) => (
                                                <div
                                                    key={index}
                                                    onMouseEnter={() =>
                                                        setActiveImages((prev) => ({
                                                            ...prev,
                                                            [item.id]: index,
                                                        }))
                                                    }
                                                    className={`h-1 w-35 rounded-xl cursor-pointer transition-all duration-500 ${activeIndex === index
                                                        ? "bg-blue-900"
                                                        : "bg-gray-400"
                                                        }`}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* TEXT */}
                                <p className="font-bold text-blue-950 text-2xl mt-3">{item.name}</p>
                                <p className="text-gray-600 font-medium mt-3">{item.title}</p>
                                <p className="text-gray-600 font-medium">{item.year}</p>
                            </div>
                        );
                    })}
                </div>

                {open && (
                    <div className='grid  grid-cols-1 md:grid-cols-2  lg:grid-cols-3 w-[90%] ml-[5%] gap-20 mt-15 '>
                        {all.map((item) => {
                            return (
                                <div key={item.id} className=''>
                                    <img src={item.img} alt="error" className='rounded-sm' /><br />
                                    <p className='font-bold text-blue-950 text-2xl'>{item.name}</p>
                                    <p className='text-gray-600 font-medium mt-3'>{item.title}</p>
                                    <p className='text-gray-600 font-medium '>{item.year}</p>

                                </div>
                            )
                        })}</div>
                )}   <button
                    onClick={() => setOpen(!open)}
                    className='bg-red-600 rounded-xl px-5 py-3 ml-[43%] text-white text-center mt-15'
                >  {open ? "Yashirish" : "Barcha mukofotlar"}
                </button><br /><br /><br />

                <div className="w-full border text-white bg-[url('/about/Delivery.jpg')] bg-cover bg-center pl-10">
                    <p className=' text-4xl font-bold mt-20 leading-15'>Mediapark sizga buyurtmangizni<br />    tez va ishonchli yetkazib beradi.</p><br />
                    <p className='font-medium'>Buyurtmangiz siz istagan vaqtda ishonchli va xavfsiz yetkazib beriladi.</p><br />
                    <button className='bg-red-600 rounded-xl px-5 py-3 text-white text-center mt-5'>Biz bilan bog'laning</button>
                </div>

                <p className='text-2xl font-bold text-blue-950 text-center mt-15'>Biz 40 dan ortiq top kompaniyalar bilan hamkorlik qilamiz.</p><br />

                <div className="relative">
                   <button className="custom-prev absolute left-5 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full border z-10">
                        <FaArrowLeftLong />
                    </button>

                    <Swiper
                        modules={[Navigation]}
                        navigation={{
                            prevEl: ".custom-prev",
                            nextEl: ".custom-next",
                        }}
                        slidesPerView={8}
                        spaceBetween={20}
                        className=' w-[90%] ml-[5%]'
                    >
                        {brend.map((item) => (
                            <SwiperSlide key={item.id}>
                                <Image
                                    src={item.img}
                                    alt="error"
                                    width={100}
                                    height={50}
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>

                  <button className="custom-next absolute right-5 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full border z-10">
                        <FaArrowRightLong />
                    </button>
                </div></div>
            <Contact />
        </div>
    );
};


'use client'
import React from 'react'
import Link from 'next/link'
import Hook from "../components/Contact.jsx"
import { FiPhoneCall } from "react-icons/fi";
import { CgMail } from "react-icons/cg";
import { PiTelegramLogo } from "react-icons/pi";
import { useState } from 'react'

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

function page() {
  const brend = [
    { id: 1, name: "TEFAL", raqam: "Telefon raqami", tel: "+998 71 249 67 67", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 2, name: "PREMIER", raqam: "Telefon raqami", tel: "+998 33 202 41 00", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 3, name: "Hisense", raqam: "Telefon raqami", tel: "+998 78 113 83 83", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 4, name: "GOODWELL", raqam: "Telefon raqami", tel: "+998 71 200 55 95", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 5, name: "REALME", raqam: "Telefon raqami", tel: "+998 90 088 04 16", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 6, name: "SAMSUNG", raqam: "Telefon raqami", tel: "+998 90 121 31 12", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 7, name: "LG", raqam: "Telefon raqami", tel: "+998 71 233 17 56", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 8, name: "XIAOMI", raqam: "Telefon raqami", tel: "+998 88 122 00 06", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 9, name: "Vivo", raqam: "Telefon raqami", tel: "+998 90 809 20 20", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 10, name: "Oppo", raqam: "Telefon raqami", tel: "+998 94 052 66 68", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 11, name: "INDESIT", raqam: "Telefon raqami", tel: "+998 71 202 10 99", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 12, name: "GEFEST", raqam: "Telefon raqami", tel: "+998 71 202 10 99", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 13, name: "VISTA", raqam: "Telefon raqami", tel: "+998 71 200 41 00", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 14, name: "SONY", raqam: "Telefon raqami", tel: "+998 71 233 17 56", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 15, name: "HOFMANN, HOTPOINT", raqam: "Telefon raqami", tel: "+998 99 820 29 29", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 16, name: "BOSCH", raqam: "Telefon raqami", tel: "+998 71 209 63 33", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 17, name: "ITIMAT, CORONA", raqam: "Telefon raqami", tel: "+998 71 202 10 99", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 18, name: "CHAYKA, JANOME", raqam: "Telefon raqami", tel: "+998 90 115 11 99", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 19, name: "AVTECH, AMAZFIT, MiBox TV, TENDA", raqam: "Telefon raqami", tel: "+998 71 207 22 21", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 20, name: "HUAWEI", raqam: "Telefon raqami", tel: "+998 71 271 23 00", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 21, name: "ACER, LENOVO, HP, CANON, EPSON", raqam: "Telefon raqami", tel: "+998 78 147 21 47", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 22, name: "ROWENTA, TEFAL, PHILLIPS, MOULINEX, GORENJE", raqam: "Telefon raqami", tel: "+998 71 233 17 56", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 23, name: "PANASONIC, DELONGHI, KENWOOD, BRAUN, ROSSO", raqam: "Telefon raqami", tel: "+998 71 273 96 71", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 24, name: "TECNO", raqam: "Telefon raqami", tel: "+998 71 233 33 07", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 25, name: "BQ", raqam: "Telefon raqami", tel: "+998 97 714 09 32", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
  ];
  const kredit = [
    { id: 1, name: "MEDIAPARK Namangan", raqam: "Telefon raqami", tel: "+998 95 290 44 54", vaqt: "Ish vaqti:", soat: "09:00 - 20:00" },
    { id: 2, name: "MEDIAPARK Xiva", raqam: "Telefon raqami", tel: "+998 93 745 16 11", vaqt: "Ish vaqti:", soat: "09:00 - 19:00" },
    { id: 3, name: "MEDIAPARK Beruniy", raqam: "Telefon raqami", tel: "+998 95 561 44 54", vaqt: "Ish vaqti:", soat: "09:00 - 19:00" },
    { id: 4, name: "MEDIAPARK To'rtko'l", raqam: "Telefon raqami", tel: "+998 93 843 88 77", vaqt: "Ish vaqti:", soat: "10:00 - 22:00" },
    { id: 5, name: "MEDIAPARK Go'zar", raqam: "Telefon raqami", tel: "+998 94 338 80 41", vaqt: "Ish vaqti:", soat: "08:00 - 20:00" },
    { id: 6, name: "MEDIAPARK Kattaqo'rg'on", raqam: "Telefon raqami", tel: "+998 93 334 17 00", vaqt: "Ish vaqti:", soat: "08:00 - 20:00" },
    { id: 7, name: "MEDIAPARK Beshkent", raqam: "Telefon raqami", tel: "+998 91 955 75 74", vaqt: "Ish vaqti:", soat: "08:00 - 20:00" },
    { id: 8, name: "MEDIAPARK Zarafshon", raqam: "Telefon raqami", tel: "+998 95 196 44 54", vaqt: "Ish vaqti:", soat: "10:00 - 22:00" },
    { id: 9, name: "MEDIAPARK Chimboy", raqam: "Telefon raqami", tel: "+998 95 197 44 54", vaqt: "Ish vaqti:", soat: "09:00 - 19:00" },
    { id: 10, name: "MEDIAPARK Qo'ng'irot", raqam: "Telefon raqami", tel: "+998 95 193 44 54", vaqt: "Ish vaqti:", soat: "09:00 - 19:00" },
    { id: 11, name: "MEDIAPARK Buxoro", raqam: "Telefon raqami", tel: "+998 95 342 44 54", vaqt: "Ish vaqti:", soat: "10:00 - 22:00" },
    { id: 12, name: "MEDIAPARK Navoiy", raqam: "Telefon raqami", tel: "+998 95 476 44 54", vaqt: "Ish vaqti:", soat: "09:00 - 21:00" },
    { id: 13, name: "MEDIAPARK Gijduvan", raqam: "Telefon raqami", tel: "+998 95 507 44 54", vaqt: "Ish vaqti:", soat: "09:00 - 21:00" },
    { id: 14, name: "MEDIAPARK Urganch", raqam: "Telefon raqami", tel: "+998 95 479 44 54", vaqt: "Ish vaqti:", soat: "10:00 - 22:00" },
    { id: 15, name: "MEDIAPARK Jizzax", raqam: "Telefon raqami", tel: "+998 95 411 44 54", vaqt: "Ish vaqti:", soat: "10:00 - 22:00" },
    { id: 16, name: "MEDIAPARK Nukus", raqam: "Telefon raqami", tel: "+998 95 560 44 54 ", vaqt: "Ish vaqti:", soat: "10:00 - 20:00" },
    { id: 17, name: "MEDIAPARK Qarshi:", raqam: "Telefon raqami", tel: "+998 95 485 44 54", vaqt: "Ish vaqti:", soat: "10:00 - 22:00" },
    { id: 18, name: "MEDIAPARK Samarqand:", raqam: "Telefon raqami", tel: "+998 95 606 44 54", vaqt: "Ish vaqti:", soat: "10:00 - 22:00" },
    { id: 19, name: "MEDIAPARK Qo'qon:", raqam: "Telefon raqami", tel: "+998 95 509 44 54", vaqt: "Ish vaqti:", soat: "10:00 - 22:00" },
    { id: 20, name: "MEDIAPARK Farg'ona:", raqam: "Telefon raqami", tel: "+998 95 201 44 54", vaqt: "Ish vaqti:", soat: "10:00 - 22:00" },
    { id: 21, name: "MEDIAPARK C-5: Toshkent", raqam: "Telefon raqami", tel: "+998 95 340 44 54", vaqt: "Ish vaqti:", soat: "09:00 - 21:00" },
    { id: 22, name: "MEDIAPARK Keles", raqam: "Telefon raqami", tel: "+998 95 508 44 54", vaqt: "Ish vaqti:", soat: "09:00 - 21:00" },
    { id: 23, name: "MEDIAPARK Beruniy Ekobozor: Toshkent", raqam: "Telefon raqami", tel: "+998 95 198 44 54", vaqt: "Ish vaqti:", soat: "10:00 - 22:00" },
    { id: 24, name: "MEDIAPARK Chimgan:Toshkent", raqam: "Telefon raqami", tel: "+998 99 992 33 63", vaqt: "Ish vaqti:", soat: "10:00 - 22:00" },
    { id: 25, name: "MEDIAPARK Yunusobod:Toshkent", raqam: "Telefon raqami", tel: "+998 95 475 44 54", vaqt: "Ish vaqti:", soat: "10:00 - 22:00" },
    { id: 26, name: "MEDIAPARK Buyuk Ipak Yo'li", raqam: "Telefon raqami", tel: "+998 95 402 44 54", vaqt: "Ish vaqti:", soat: "10:00 - 22:00" },
    { id: 27, name: "MEDIAPARK Qoyliq:Toshkent", raqam: "Telefon raqami", tel: "+998 95 363 44 54 ", vaqt: "Ish vaqti:", soat: "09:00 - 21:00" },
    { id: 28, name: "MEDIAPARK Rohat:Toshkent", raqam: "Telefon raqami", tel: "+998 95 478 44 54", vaqt: "Ish vaqti:", soat: "09:00 - 21:00" },
    { id: 29, name: "MEDIAPARK Sergeli:Toshkent", raqam: "Telefon raqami", tel: "+998 99 860 77 45", vaqt: "Ish vaqti:", soat: "10:00 - 22:00" },
    { id: 30, name: "MEDIAPARK Chilonzor:Toshkent", raqam: "Telefon raqami", tel: "+998 99 846 81 33", vaqt: "Ish vaqti:", soat: "10:00 - 22:00 " },
    { id: 31, name: "MEDIAPARK Uchtepa:Toshkent", raqam: "Telefon raqami", tel: "+998 95 309 44 54", vaqt: "Ish vaqti:", soat: "10:00 - 22:00" },
    { id: 32, name: "MEDIAPARK Qoratosh: Toshkent ", raqam: "Telefon raqami", tel: "+998 95 362 44 54", vaqt: "Ish vaqti:", soat: "10:00 - 22:00" },
  ];


  const [section, setSection] = useState("raqam");

  const groupedBrands = [];

  for (let i = 0; i < brend.length; i += 12) {
    groupedBrands.push(brend.slice(i, i + 12));
  }

  const groupedKredit = [];
  for (let i = 0; i < kredit.length; i += 12) {
    groupedKredit.push(kredit.slice(i, i + 12));
  }

  const contact = [
    { id: 1, name: "Bizga qoʻngʻiroq qiling", title: "Sizda savol tugʻildimi? Biz yordam beramiz!", tel: "+998 71 203 33 33", icon: FiPhoneCall },
    { id: 2, name: "Bizga yozing", title: "Gʻoya va takliflaringiz bormi? Biz doim muloqotga tayyormiz!", tel: "info@mediapark.uz", icon: CgMail },
    { id: 3, name: "Biznes uchun", title: "Yuridik shaxslar bilan ishlash departamenti", tel: "corporate@mediapark.uz", icon: CgMail },
    { id: 4, name: "Bizga yozing", title: "Telegram chatda sizning savollaringizga javob topiladi", tel: "@MEDIAPARK_SUPPORT", icon: PiTelegramLogo },
  ];

  const raqam = [
    { id: 1, name: "Kadrlar bo'limi", raqam: "Telefon raqami", tel: "+998 71 203 33 33", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 2, name: "Kadrlar bo'limi", raqam: "Telefon raqami", tel: "+998 71 203 33 33", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 3, name: "Kadrlar bo'limi", raqam: "Telefon raqami", tel: "+998 71 203 33 33", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
    { id: 4, name: "Kadrlar bo'limi", raqam: "Telefon raqami", tel: "+998 71 203 33 33", vaqt: "Ish vaqti:", soat: "09:00 - 18:00" },
  ];

  return (
    <div>
      <div className='flex gap-3 ml-3'>
        <Link href="/" className=' px-2 py-1 mt-25 rounded-sm bg-gray-100 text-[13px] text-gray-600'>Asosiy sahifa/ </Link>
        <p className=' px-2 py-1 mt-25 rounded-sm bg-gray-100 text-[13px]'>Bizning do'konlarimiz</p>
      </div>
      <p className='text-4xl ml-4 mt-7 font-bold '>Biz bilan bog'lanish</p>

      <div className="ml-4">
        <button onClick={() => setSection("raqam")} className={`border p-3 rounded-xl hover:text-red-600 hover:border-red-600
      ${section === "raqam"
            ? "bg-white border-red-600 text-red-600"
            : " text-gray-600 bg-gray-100 "
          }`}>
          Telefon raqamlar
        </button>

        <button onClick={() => setSection("brend")} className={`border p-3 rounded-xl ml-3 hover:text-red-600 hover:border-red-600
      ${section === "brend"
            ? "bg-white border-red-600 text-red-600"
            : " text-gray-600 bg-gray-100 "
          }`} >
          Brendlar
        </button>
        <button onClick={() => setSection("kredit")} className={`border p-3 rounded-xl ml-3 hover:text-red-600 hover:border-red-600
      ${section === "kredit"
            ? "bg-white border-red-600 text-red-600"
            : " text-gray-600 bg-gray-100 "
          }`} >
          Kredit bo'limi
        </button>
      </div><br />

      <div>
        {section === "raqam" && (
          <div className='grid grid-cols-4 gap-5 ml-[1%] w-[98%]'>
            {raqam.map((item) => {
              return (
                <div key={item.id} className='p-5 border border-gray-300 rounded-2xl'>
                  <p className="font-bold">{item.name}</p><br />
                  <p className='text-gray-600 text-[13px]'>{item.raqam}</p>
                  <p className="font-bold">{item.tel}</p><br />
                  <p className='text-gray-600 text-[13px]'>{item.vaqt}</p>
                  <p className="font-bold">{item.soat}</p>
                </div>
              )
            })}
          </div>
        )}

        {section === "brend" && (
          <div className="relative w-[98%] ml-[1%] ">

            <Swiper
              modules={[Navigation, Pagination]}
              navigation={{
                prevEl: ".custom-prev",
                nextEl: ".custom-next",
              }}
              pagination={{
                clickable: true,
                renderBullet: function (index, className) {
                  return `<span class="${className}">${index + 1}</span>`;
                },
              }}

            >
              {groupedBrands.map((group, index) => (
                <SwiperSlide key={index}>
                  <div className="grid grid-cols-4 gap-5">
                    {group.map((item) => (
                      <div
                        key={item.id}
                        className="p-5 border border-gray-300 rounded-2xl"
                      >
                        <p className="font-bold">{item.name}</p>
                        <br />

                        <p className="text-gray-600 text-[13px]">
                          {item.raqam}
                        </p>
                        <p className="font-bold">{item.tel}</p>

                        <br />

                        <p className="text-gray-600 text-[13px]">
                          {item.vaqt}
                        </p>
                        <p className="font-bold">{item.soat}</p>
                      </div>
                    ))}
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="flex justify-between items-center mt-8">
              <button className="custom-prev flex items-center gap-2">
                <FaArrowLeft />
                Avvalgisi
              </button>

              <button className="custom-next flex items-center gap-2">
                Keyingisi
                <FaArrowRight />
              </button>
            </div>

          </div>
        )}
      </div><br />

      {section === "kredit" && (
        <div className="relative w-[98%] ml-[1%]">

          <Swiper
            modules={[Navigation, Pagination]}
            navigation={{
              prevEl: ".kredit-prev",
              nextEl: ".kredit-next",
            }}
            pagination={{
              clickable: true,
              renderBullet: (index, className) => {
                return `<span class="${className}">${index + 1}</span>`;
              },
            }}
          >
            {groupedKredit.map((group, index) => (
              <SwiperSlide key={index}>
                <div className="grid grid-cols-4 gap-5">
                  {group.map((item) => (
                    <div key={item.id}>
                      <div
                        key={item.id}
                        className="p-5 border border-gray-300 rounded-2xl h-60"
                      >
                        <p className="font-bold">{item.name}</p>
                        <br />

                        <p className="text-gray-600 text-[13px]">
                          {item.raqam}
                        </p>
                        <p className="font-bold">{item.tel}</p>

                        <br />

                        <p className="text-gray-600 text-[13px]">
                          {item.vaqt}
                        </p>
                        <p className="font-bold">{item.soat}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="flex justify-between items-center mt-8">
            <button className="kredit-prev flex items-center gap-2">
              <FaArrowLeft />
              Avvalgisi
            </button>

            <button className="kredit-next flex items-center gap-2">
              Keyingisi
              <FaArrowRight />
            </button>
          </div>

        </div>
      )}

      <div className='grid grid-cols-4 gap-5 w-[98%] ml-[1%]'>
        {contact.map((item) => {
          const Icon = item.icon
          return (

            <div key={item.id} className='border border-gray-300 rounded-2xl p-6  '>
              <div className='bg-red-100 w-10 h-10 rounded-xl flex items-center' >
                <Icon className=' text-2xl text-red-600  ml-2 ' /></div>
              <p className='font-bold mt-2 '>{item.name}</p>
              <p className='text-gray-600 text-[14px] mt-2'>{item.title}</p>
              <p className='text-red-600 font-bold mt-2'>{item.tel}</p>
            </div>
          )
        })}
      </div>
      <p className='text-2xl font-bold ml-4 mt-7'>Rekvizitlar</p><br />
      <div className='flex gap-5 ml-4'>
        <div className=''>
          <p className='text-gray-600 text-[13px]'>Nomi</p>
          <p className=' font-semibold'>GRAND ELECTRA MALL ma'suliyati cheklangan <br />jamiyati</p><br />
          <p className='text-gray-600 text-[13px]'>Pochta manzili</p>
          <p className=' font-semibold'>100021, Toshkent, Shayxontohur tumani, Qoratash<br /> 11A.</p>
        </div>
        <div className=''>
          <p className='text-gray-600 text-[13px]'>Yuridik manzil</p>
          <p className=' font-semibold'>Toshkent shahar, Shayxontohur tumani, Qoratosh <br />11A.</p><br />
          <p className='text-gray-600 text-[13px]'>Guvohnoma</p>
          <p className=' font-semibold'>47540</p>
        </div>
        <div className=''>
          <p className='text-gray-600 text-[13px]'>ИНН / КПП</p>
          <p className=' font-semibold'>312683101</p><br />
        </div>
      </div><br /><br />

      <Hook />
    </div>
  )
}

export default page
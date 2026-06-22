"use client"
import React from 'react'
import Contact from "../components/Contact.jsx"
import Footer from "../components/Footer.jsx"
import Link from 'next/link.js'
import { useState } from 'react'
function page() {
  const [section, setSection] = useState("pickup");
  return (
    <div>
          <style>{`
        nav {
          display: none;
        }
      `}</style>
      <div className='w-full  '>
        <div className='flex gap-3 ml-3'>
          <Link href="/" className=' px-2 py-1 mt-25 rounded-sm bg-gray-100 text-[13px] text-gray-600'>Asosiy sahifa/ </Link>
          <p className=' px-2 py-1 mt-25 rounded-sm bg-gray-100 text-[13px]'>Yetkazib berish</p>
        </div>
        <div className=' border flex  flex-col lg:flex-row    p-5 '>
          <div className='lg:w-[60%]  pl-20 pt-30 text-center'>
            <p className='text-3xl font-bold '>Mahsulotni xarid qiling va uni qabul qilib olishning oʻzingiz uchun eng qulay yoʻlini tanlang!</p><br />
            <p >Kuryer yordamida yetkazib berish va xaridor tomonidan doʻkondan olib ketish — asosiy shartlar</p></div>
          <img src="/delivery/photo1.svg" alt="error"  />
        </div>

        <div className="bg-gray-100 px-2 py-3 w-fit flex justify-between rounded-xl mx-auto mt-10">
          <button onClick={() => setSection("delivery")} className={`px-7 py-3 font-bold text-2xl rounded-xl 
      ${section === "delivery"
              ? "bg-white text-black"
              : "bg-transparent text-gray-600"
            }`}>
            Yetkazib berish
          </button>

          <button onClick={() => setSection("pickup")} className={`px-7 py-3 font-bold text-2xl rounded-xl 
      ${section === "pickup"
              ? "bg-white text-black"
              : "bg-transparent text-gray-600"
            }`} >
            Olib ketish
          </button>
        </div>

        <div className="mt-5">
          {section === "delivery" && (
            <div>
              <div className='w-full bg-pink-50  flex flex-col lg:flex-row pt-20 pb-10 '>
                <img src="/delivery/photo2.svg" className=' w-200 h-100' />
                <div className=' pt-10   px-20 pl-10 '>
                  <p className='text-blue-950 font-bold text-3xl'>2 soat ichida tezkor yetkazib berish</p><br />
                  <p>* Soat 20:00 gacha boʻlgan buyurtmalarni tezkor yetkazib berish — kerakli paytda muhim texnikani tezkor yetkazib berish xizmati.</p><br />
                  <p className='text-blue-950 font-bold text-2xl'>Buyurtmani maksimal tezlikda qabul qilib<br /> oling:</p>
                  <div className='pl-5  '>
                    <div className='flex items-center gap-2'>
                      <img src="/delivery/tick.png" alt="error" className='w-7 h-7' />
                      <p>Savatchaga tovarni qoʻshing, buyurtmani rasmiylashtirish vaqtida «2 soat ichida tezkor yetkazib berish» xizmatini tanlang</p></div><br />
                    <div className='flex items-center gap-2'>
                      <img src="/delivery/tick.png" alt="error" className='w-7 h-7' />
                      <p>Yetkazib berish manzilini koʻrsating va buyurtma uchun onlayn yoki elektron yoʻl bilan toʻlov qilish imkoniyatini tanlang.</p></div><br />
                    <div className='flex items-center gap-2'>
                      <img src="/delivery/tick.png" alt="error" className='w-8 h-8' />
                      <p>Buyurtma yetkazib berilishini 2 – 3 soat kuting!</p></div></div>
                </div>
              </div>
              <div className='w-full flex flex-col lg:flex-row  rounded-2xl bg-gray-100  mt-15 justify-center pb-10'>
                <img src="/delivery/photo3.svg" alt="error" className='w-150 h-100 pt-10  mx-auto' />
                <div className=' pt-20 pl-10  mx-auto w-fit'>
                  <p className='text-blue-950 font-bold text-3xl'>Standart yetkazib berish</p><br />
                  <p >Standart yetkazib berish — doim aktual, xaridorlar va kuryerlar uchun maksimal xavfsiz.</p><br />
                  <p className='text-blue-950 font-bold text-3xl'>Hammasi oson:</p><br />
                  <div className='flex items-center gap-2'>
                    <img src="/delivery/tick.png" alt="error" className='w-8 h-8' />
                    <p>Saytimiz yoki ilovamiz orqali buyurtmani rasmiylashtiring.</p></div><br />
                  <div className='flex items-center gap-2'>
                    <img src="/delivery/tick.png" alt="error" className='w-5 h-5' />
                    <p>Rasmiylashtirish paytida yetkazib berish xizmatini tanlang. Yetkazib berish narxi buyurtma summasiga va qoʻshimcha xizmatlar tanlanganiga bogʻliq.</p></div><br />
                  <div className='flex items-center gap-2'>
                    <img src="/delivery/tick.png" alt="error" className='w-7 h-7' />
                    <p>Buyurtma uchun sayt yoki ilova orqali toʻlov qiling va yangi texnikadan bahra oling!</p></div></div>
              </div>
            </div>
          )}

          {section === "pickup" && (
            <div>
              <div className='w-full  flex flex-col lg:flex-row pt-30 '>
                <img src="/delivery/photo4.svg" className=' w-200 h-100 mx-auto ' />
                <div className=' pt-10  pl-10 mx-auto'>
                  <p className='text-blue-950 font-bold text-3xl'>Olib ketish</p><br />
                  <p>«Mediapark»da mahsulot xarid qiling va buyurtmani doʻkondan olib keting!</p><br />
                  <p className='text-blue-950 font-bold text-2xl'>Hammasi oson:</p>
                  <div className='pl-5  w-fit'>
                    <div className='flex items-center gap-2 '>
                      <img src="/delivery/tick.png" alt="error" className='w-7 h-7' />
                      <p>Saytimiz yoki ilovamiz orqali mahsulotni buyurtma qiling, rasmiylashtirish vaqtida mahsulot xaridor tomonidan olib ketilishini tanlang.</p></div><br />
                    <div className='flex items-center gap-2'>
                      <img src="/delivery/tick.png" alt="error" className='w-7 h-7' />
                      <p>SMS borganidan keyin oʻz mahsulotingizni olib ketish uchun tashrif buyuring.</p></div><br />
                   </div>
                </div>
              </div>
              <div className=' flex  mt-15 justify-center flex-col lg:flex-row'>
                <img src="/delivery/photo5.svg" alt="error" className=' mx-auto' />
                <div className=' pt-20 pl-10  mx-auto'>
                  <p className='text-blue-950 font-bold text-3xl'>Tarqatish punktlari orqali buyurtmani olish</p><br />
                  <p className='text-blue-950 font-bold text-3xl'>Buyurtmani uyingiz oldidagi tarqatish punkti yoki pochta orqali qabul qiling!</p><br />
                  <div className='flex items-center gap-2'>
                    <img src="/delivery/tick.png" alt="error" className='w-8 h-8' />
                    <p>Saytimiz yoki ilovamiz orqali xaridor tomonidan olib ketish yoki yetkazib berish punktlari orqali olish xizmatini tanlagan holda eng kami 700 000 soʻm miqdorida buyurtma bering (barcha chegirmalarni hisobga olgan holda).</p></div><br />
                  <div className='flex items-center gap-2'>
                    <img src="/delivery/tick.png" alt="error" className='w-5 h-5' />
                    <p>Buyurtmangizni «Mediapark»ning Oʻzbekiston bo'ylab xohlagan filiallaridan biri orqali qabul qilib oling.</p></div><br />
                </div>
              </div>
              <div className=' flex flex-col lg:flex-row mt-15 '>
                <img src="/delivery/photo6.svg" alt="error" className='w-150 h-100' />
                <div className=' pt-20 pl-10  mx-auto'>
                  <p className='text-blue-950 font-bold text-3xl'>Pick-Up 15 daqiqada olib ketish</p><br />
                  <p >Hayotda turli holatlar uchrashi mumkin, shu sababli biz buyurtmani olishning super tezkor imkoniyatini yaratdik!</p><br />
                  <p className='text-blue-950 font-bold text-3xl'>Buyurtmani maksimal tezlikda qabul qilib oling:</p><br />
                  <div className='flex items-center gap-2'>
                    <img src="/delivery/tick.png" alt="error" className='w-8 h-8' />
                    <p>Saytimiz yoki ilovamiz orqali mahsulot buyurtma qiling.</p></div><br />
                  <div className='flex items-center gap-2'>
                    <img src="/delivery/tick.png" alt="error" className='w-5 h-5' />
                    <p>Buyurtma uchun onlayn yoki elektron yoʻl bilan toʻlov qilish imkoniyatini tanlang.</p></div><br />
                  <div className='flex items-center gap-2'>
                    <img src="/delivery/tick.png" alt="error" className='w-7 h-7' />
                    <p>Buyurtmani 15 daqiqadan soʻng oʻzingizga eng yaqin doʻkonlarimizdan birida qabul qilib oling!</p></div></div>
              </div>
               <Link href="/" className='bg-red-600 px-4 py-4 rounded-xl text-white  mt-20 block  w-fit mx-auto'>Xaridni boshlash</Link>
            </div>
          )}
        </div>
      </div>
     
      <Contact />
      
    </div>
  )
}

export default page
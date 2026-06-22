"use client";
import React from 'react'
import Link from 'next/link.js'

import { IoLocationOutline } from "react-icons/io5";

import dynamic from "next/dynamic";

const Map = dynamic(
  () => import("../components/Map"),
  { ssr: false }
);


function page() {
  const shop = [
    {id:1, name: "MEDIAPARK Keles", title: "111100, Toshkent viloyati, Keles, Keles Yo‘li ko‘chasi, 104", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:2, name: "MEDIAPARK Marg'ilon", title: "Marg'ilon, ko'ch. BurhoddinMarg'inoniy, 69-uy 'Ansor' savdo markazi", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:3, name: "MEDIAPARK Qoraqamish", title: "Toshkent sh., Olmazor tumani, Muxbir ko'chasi", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:4, name: "MEDIAPARK Alfraganus", title: "Toshkent sha., Mirobod tumani, MFY Tong yulduzi, Qo'shko'prik ko'chasi, 18.30-uy", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:5, name: "MEDIAPARK Urganch 2", title: "220100, Xorazm viloyati,Urganch shahar, Yog'du ko'chasi 40.", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:6, name: "MEDIAPARK Andijon", title: "170100, Andijon shahar, Bobur shox ko’chasi 32-uy", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:7, name: "MEDIAPARK Beruniy", title: "230200, Qoraqalpog‘iston, Beruniy tumani, Beruniy MSG, Beruniy ko‘chasi, 14-uy.", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:8, name: "MEDIAPARK To'rtko'l", title: "231200, Qoraqalpog‘iston, To‘rtko‘l tumani, To‘rtko‘l MSG, Zamandosh ko‘chasi, 1 B", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:9, name: "MEDIAPARK Shahrisabz", title: "181300, Ipak Yo‘li ko‘chasi, Kitob, Shakhrisabz city, Qashqadaryo Region, Uzbekistan", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:10, name: "MEDIAPARK Chimboy", title: "231400, Qoraqalpog‘iston, Chimboy shahri, Ibroim Yusupov ko‘chasi, 78-uy", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:11, name: "MEDIAPARK Qo'ng'irot", title: "230600, Qoraqalpog‘iston, Qo‘ng‘irot T.Aybergenov ko‘chasi.", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:12, name: "MEDIAPARK Buxoro", title: "200100, Buxoro shahri. Islom Karimov ko‘chasi, 108", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:13, name: "MEDIAPARK Navoiy", title: "210100, Navoiy shahri, 17 shoh ko‘chasi, M Tarobiy ko‘chasi, 105A", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:14, name: "MEDIAPARK G'ijduvon", title: "200500, Buxoro viloyati, G‘ijduvon tumani, Pamoza MFY, Yu Xamadoniy ko‘chasi", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:15, name: "MEDIAPARK C-5", title: "111100, Toshkent viloyati, Keles, Keles Yo‘li ko‘chasi, 104", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:16, name: "MEDIAPARK Qoratosh", title: "111100, Toshkent viloyati, Keles, Keles Yo‘li ko‘chasi, 104", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:17, name: "MEDIAPARK Urganch", title: "111100, Toshkent viloyati, Keles, Keles Yo‘li ko‘chasi, 104", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:18, name: "MEDIAPARK Jizax", title: "111100, Toshkent viloyati, Keles, Keles Yo‘li ko‘chasi, 104", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:19, name: "MEDIAPARK Chimgon", title: "111100, Toshkent viloyati, Keles, Keles Yo‘li ko‘chasi, 104", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:20, name: "MEDIAPARK Nukus", title: "111100, Toshkent viloyati, Keles, Keles Yo‘li ko‘chasi, 104", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:21, name: "MEDIAPARK Uchtepa", title: "111100, Toshkent viloyati, Keles, Keles Yo‘li ko‘chasi, 104", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:22, name: "MEDIAPARK Yunusobod", title: "111100, Toshkent viloyati, Keles, Keles Yo‘li ko‘chasi, 104", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:23, name: "MEDIAPARK Chilonzor", title: "111100, Toshkent viloyati, Keles, Keles Yo‘li ko‘chasi, 104", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:24, name: "MEDIAPARK Farg'ona", title: "111100, Toshkent viloyati, Keles, Keles Yo‘li ko‘chasi, 104", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:25, name: "MEDIAPARK Qarshi", title: "111100, Toshkent viloyati, Keles, Keles Yo‘li ko‘chasi, 104", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:26, name: "MEDIAPARK Buyuk Ipak yo'li ", title: "111100, Toshkent viloyati, Keles, Keles Yo‘li ko‘chasi, 104", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:27, name: "MEDIAPARK Sergeli", title: "111100, Toshkent viloyati, Keles, Keles Yo‘li ko‘chasi, 104", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:28, name: "MEDIAPARK Qo'qon", title: "111100, Toshkent viloyati, Keles, Keles Yo‘li ko‘chasi, 104", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:29, name: "MEDIAPARK Rohat", title: "111100, Toshkent viloyati, Keles, Keles Yo‘li ko‘chasi, 104", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
    {id:30, name: "MEDIAPARK Qo'yliq", title: "111100, Toshkent viloyati, Keles, Keles Yo‘li ko‘chasi, 104", time: "09:00 - 21:00", tel: "+998 71 203 33 33"},
  ]
  return (
    <div className='bg-gray-100'>
        <style>{`
        nav {
          display: none;
        }
      `}</style>
        <div className='w-full'>
          <div className='flex gap-3 ml-3'>
          <Link href="/" className=' px-2 py-1 mt-25 rounded-sm bg-gray-100 text-[13px] text-gray-600'>Asosiy sahifa/ </Link>
          <p className=' px-2 py-1 mt-25 rounded-sm bg-gray-100 text-[13px]'>Bizning do'konlarimiz</p>
        </div><br /><br />
        <p className='text-4xl font-bold text-blue-950 ml-3'>Bzining do'konlarimiz</p>
<div className='flex flex-col lg:flex-row justify-evenly '>
        <div className='lg:w-[30%] rounded-xl bg-white ml-3 shadow-lg h-[600px] overflow-y-auto p-3 mt-10'>
          <input type="text" placeholder="Do'konnni qidirish" className='border rounded-xl border-gray-300 font-medium text-gray-600 w-[90%] ml-[5%] p-3 mt-3' />
      <Link href="/error" > <button className='w-25 h-10 border border-gray-300 rounded-xl hover:border-black ml-[5%] font-medium text-[13px] mt-5'>Hozir ochiq</button></Link>
      <Link href="/error" > <button className='w-25 h-10 border border-gray-300 rounded-xl hover:border-black ml-[5%] font-medium text-[13px]'>Yaqin joyda</button></Link>
          {shop.map((item) => {
            return(
              <div key={item.id} className='w-[90%] ml-[5%] rounded-xl border border-gray-300 p-3 mt-3'>
               <div className='flex gap-3'> <IoLocationOutline className='text-4xl font-bold text-gray-600'/>
              <div> <p className='font-bold '>{item.name}</p>
                <p className='text-gray-600 font-medium text-[13px] mt-3'>{item.title}</p>
                <div className='flex gap-10 mt-3'>
                <p className=' font-medium text-[13px]'>{item.time}</p>
                <p className=' font-medium text-[13px]'>{item.tel}</p>
              </div>
              </div></div> </div>
            )
          })}
        
</div>
      {/* Leaflet */}
        <div className='lg:w-[65%]  mt-10 rounded-xl relative z-0'>
            <Map/>
           
        </div>
        </div>
    </div><br /><br /></div>
  )
}

export default page
import React from 'react'

import { FaTelegram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { FaFacebookSquare } from "react-icons/fa";

function Footer() {
  
  const humo = [
    { id: 1, img: "/card/photo1.png" },
    { id: 2, img: "/card/photo2.png" },
    { id: 3, img: "/card/photo3.png" },
    { id: 4, img: "/card/photo4.png" },
    { id: 5, img: "/card/photo5.png" },
    { id: 6, img: "/card/photo6.png" },
  ]
  return (
    <footer>
    <div className="w-full bg-slate-900  text-white lg:flex justify-between px-5 py-10 md:inline-block sm:inline-block">
            <div className=" leading">
          <p className="text-3xl font-bold">MEDIAPARK</p><br />
          <p className="font-medium">Savollaringiz boʻlsa, javob berishga<br /> tayyormiz!</p>
          <p className="font-bold">+998 71 203 33 33</p><br />
          <p className="font-medium">Ish vaqti:</p>
          <p className="font-bold">Har kuni: 09:00 - 21:00</p><br />
        </div>
        <div className="lg:flex gap-10 md:flex-row sm:flex-row ">
          <div>
            <p className="font-medium">To'lov usullari</p><br />

            <div className="grid grid-cols-2 gap-3 ">
              {humo.map((item) => (
                <div  key={item.id} className="bg-gray-800 border rounded-xl w-25 h-13 items-center flex ">
                  <img src={item.img} alt="error" width={40} height={30} className=" ml-8" />
                </div>
              ))}
            </div>

          </div>

          <div className="font-medium  leading-[30px]">
            <p className="font-bold ">Ma'lumot</p>
            <p className="text-gray-600">Biz haqimizda</p>
            <p className="text-gray-600">Kafolat</p>
            <p className="text-gray-600">Aksiya</p>
            <p className="text-gray-600">Bizning do'konlarimiz</p>
          </div>
          <div className="font-medium  leading-[30px]">
            <p className="font-bold ">Xizmatlar</p>
            <p className="text-gray-600">Xizmatlar</p>
            <p className="text-gray-600">To'lov usullari</p>
            <p className="text-gray-600">Ommaviy to'lovlarda</p>
            <p className="text-gray-600">Hamkorlik</p>
            <p className="text-gray-600">Qaytarish tartibi</p>
          </div>
          <div className="font-medium  leading-[30px]">
            <p className="font-bold ">Mizjozlar uchun</p>
            <p className="text-gray-600">Yetkazib berish</p>
            <p className="text-gray-600">Biz bilan bog'laning</p>
            <p className="text-gray-600">Servis center</p>
            <p className="text-gray-600">Izoh qoldirish</p>
            <p className="text-gray-600">Vakansiyalar</p>
          </div>
        </div></div>

             <div className="w-full h-10 bg-gray-800 flex place-content-end">
                <div className="flex  text-white w-50 justify-between">
                  <FaTelegram className="text-3xl" />
                  <FaTwitter className="text-3xl" />
                  <AiFillInstagram className="text-3xl" />
                  <FaFacebookSquare className="text-3xl" />
        
        
        
                </div>
              </div>
      </footer>
   
  )
}

export default Footer
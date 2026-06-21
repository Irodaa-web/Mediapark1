import React from 'react'
import { FaChevronRight } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa";
import { FaRegCalendarAlt } from "react-icons/fa";

function Maqolalar() {
    const categories = [
    { id: 1, name: "Hammasi" },
    { id: 2, name: "Ilova" },
    { id: 3, name: "Ma'lumotlar" },
    { id: 4, name: "Dasturlar" },
    { id: 5, name: "Maslahatlar" },
    { id: 6, name: "Noutbuk" },
    { id: 7, name: "Bulut" },
    { id: 8, name: "Smartfon" },
    { id: 9, name: "Kompyuter" },
    { id: 10, name: "Yangiliklar" },
    { id: 11, name: "Layfhak" },
    { id: 12, name: "Internet" },
    { id: 13, name: "Texnologiyalar" },
    { id: 14, name: "AI" },
  ]

  const card = [
    { id: 1, name: "Futbol tomosha qilish uchun televizorni qanday tanlash", description: "Ushbu maqolada to‘g‘ri televizor tanlashda nimalarga ahamiyat", tomosha: "38", sana: "10-06-2026", img: "/maqola/photo1.png" },
    { id: 2, name: "Vivo V70 Lite 5G smartfonini taqdim etdi", description: "Qurilma Sony tomonidan ishlab chiqilgan 50 MP kamera va 6500", tomosha: "38", sana: "10-06-2026", img: "/maqola/photo2.png" },
    { id: 3, name: "Telegram ilovasi yana Apple Watch uchun chiqarildi", description: "Ilovani App Store orqali allaqachon yuklab olish mumkin.", tomosha: "38", sana: " 09-06-2026", img: "/maqola/photo3.png" },
    { id: 4, name: "Apple Design Awards 2026 g‘oliblarini e’lon qildi:", description: "Bu yil g‘oliblar olti yo‘nalishda tanlandi. Har bir nominatsiyada", tomosha: "38", sana: "09-2026", img: "/maqola/photo4.png" },
    { id: 5, name: "Apple iOS 27’ni taqdim etdi: qanday yangiliklar bor, qaysi", description: "Mobil operatsion tizimning yangi versiyasida unumdorlikni", tomosha: "38", sana: "09-2026", img: "/maqola/photo5.png" },
  ]
  return (
    <div>   <div className="flex justify-between">
            <p className="text-blue-950 font-bold text-2xl mt-2 ">Maqolalar</p>
            <div className="bg-gray-100  flex rounded-xl w-43  items-center px-2">Hammasini ko'rish <FaChevronRight /></div></div>
          <br />
          <div className="flex flex-wrap gap-1 text-gray-600">
            {categories.map((item) => (
              <div
                key={item.id}
                className="border rounded-xl bg-gray-100 px-3 py-1 w-fit"
              >
                <p className="text-sm whitespace-nowrap">
                  {item.name}
                </p>
              </div>
            ))}
          </div><br />
    
          <div className="grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2">
            {card.map((item) => (
              <div key={item.id} className=" max-w-60  rounded-xl relative ">
                <img src={item.img} alt="error" className=" h-35  rounded-xl " />
                <div className=" border-red-600 pl-2">
                  <p className="bold">{item.name}</p>
                  <p className="text">{item.description}</p>
                  <div className="flex w-40 justify-between  text">
                    <p className="flex items-center"><FaRegEye />{item.tomosha}</p>
                    <p className="flex items-center "><FaRegCalendarAlt />{item.sana}</p></div>
                </div>
              </div>
            ))}
          </div></div>
  )
}

export default Maqolalar
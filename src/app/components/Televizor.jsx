import React from 'react'
import { SlBasket } from "react-icons/sl";

function Televizor() {
     
  const tv = [
    { id: 1, name: "Televizor Artel Prime Edition Google Tv UHD A55MQ9700 - Toshkentda", oy: "541 125 so'm / oyiga", narx: "5 000 000 so'm", img: "/televizorlar/photo1.webp" },
    { id: 2, name: "Televizor Smart TV LG Nanocell AI NANO80 50NANO80A6B - Toshkentda", oy: "687228 so'm / oyiga", narx: "6 350 000 so'm", img: "/televizorlar/photo2.webp" },
    { id: 3, name: "Televizor Samsung Vision AI Smart TV QE55Q7FAAUXUZ - Toshkentda", oy: "757 575 so'm / oyiga", narx: "7 000 000 so'm", img: "/televizorlar/photo3.webp" },
    { id: 4, name: "Televizor LG Nanocell AI 4K 50NANO81A6A - Toshkentda", oy: "687 228 so'm / oyiga", narx: "6 350 000 so'm", img: "/televizorlar/photo4.webp" },
    { id: 5, name: "Televizor Artel Prime Edition Google Tv UHD A55MQ9700 - Toshkentda", oy: "482  so'm / oyiga", narx: "4 460 000 so'm", img: "/televizorlar/photo5.webp" },
  ];
  return (
    <div>
          <p className="text-blue-950 font-bold text-2xl mt-2 ">Yorqin lahzalar uchun televizorlar!</p><br />
              <div className="grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2">
                {tv.map((item) => (
                  <div key={item.id} className="border max-w-60  rounded-xl relative pl-2 ">
                    <img src={item.img} alt="error" className=" h-45 ml-8 mt-2 " />
                    <p className="text">{item.name}</p><br />
                    <p className="oy">{item.oy}</p><br /><br />
                    <p className="narx">{item.narx}</p>
                    <button className="basket"><SlBasket className="text-white ml-2" /></button>
                  </div>
                ))}
              </div>
    </div>
  )
}

export default Televizor
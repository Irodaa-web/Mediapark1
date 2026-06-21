import React from 'react'
import { SlBasket } from "react-icons/sl";

function Servis() {
    const servis = [
    { id: 1, name: "O‘rnatib berish Pishirish paneli", oy: "16 233 so'm / oyiga", narx: "150 000 so'm", img: "/servis/photo1.webp" },
    { id: 2, name: "O‘rnatib berish Dudburon", oy: "16 233 so'm / oyiga", narx: "150 000 so'm", img: "/servis/photo2.webp" },
    { id: 3, name: "O‘rnatib berish Kir yuvish mashinasi", oy: "16 233 so'm / oyiga", narx: "150  000 so'm", img: "/servis/photo3.webp" },
    { id: 4, name: "O‘rnatib berish Televizor", oy: "21 645 so'm / oyiga", narx: "200 000 so'm", img: "/servis/photo4.webp" },
    { id: 5, name: "O‘rnatib berish Konditsioner 9-12-18", oy: "64 935 so'm / oyiga", narx: "600 000 so'm", img: "/servis/photo5.webp" },
  ];
  return (
    <div>
        <p className="text-blue-950 font-bold text-2xl mt-2 ">Servis va xizmat ko'rsatish</p><br />
              <div className="grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2">
                {servis.map((item) => (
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

export default Servis
import React from 'react'

import { SlBasket } from "react-icons/sl";

function Tozalik() {
    
  const tozalik = [
    { id: 1, name: "Changyutgich Avalon VCC2255B Kulrang", oy: "220 562 so'm / oyiga", narx: "2 038 000 so'm", img: "/tozalik/photo1.webp" },
    { id: 2, name: "Konteynerli changyutgich Tefal Silence Force Cyclonic", oy: "595 129 so'm / oyiga", narx: "5 499 000 so'm", img: "/tozalik/photo2.webp" },
    { id: 3, name: "Simsiz yuvuvchi changyutgich Tefal X-Clean 4 GF5035F0", oy: "486 904 so'm / oyiga", narx: "4 499 000 so'm", img: "/tozalik/photo3.webp" },
    { id: 4, name: "Changyutgich TEFAL TW3235EA", oy: "140 584 so'm / oyiga", narx: "1 299 000 so'm", img: "/tozalik/photo4.webp" },
    { id: 5, name: "Changyutgich TEFAL TW4B50EA", oy: "183 874 so'm / oyiga", narx: "1 699 000 so'm", img: "/tozalik/photo5.webp" },
  ];
  return (
    <div> <p className="text-blue-950 font-bold text-2xl mt-2 ">Ideal tozalik kafolati!</p><br />
          <div className="grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2">
            {tozalik.map((item) => (
              <div key={item.id} className="border max-w-60  rounded-xl relative pl-2 ">
                <img src={item.img} alt="error" className=" h-45 ml-8 mt-2 " />
                <p className="text">{item.name}</p><br />
                <p className="oy">{item.oy}</p><br /><br />
                <p className="narx">{item.narx}</p>
                <button className="basket"><SlBasket className="text-white ml-2" /></button>
              </div>
            ))}
          </div></div>
  )
}

export default Tozalik
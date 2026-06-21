import React from 'react'
import { SlBasket } from "react-icons/sl";

function Oshxona() {
     const oshxona = [
    { id: 1, name: "Aerogril TEFAL EY245B10", oy: "194 696 so'm / oyiga", narx: "1 799 000 so'm", img: "/oshxona/photo1.webp" },
    { id: 2, name: "Aerogril TEFAL EY505D15", oy: "248 809 so'm / oyiga", narx: "2 299 000 so'm", img: "/oshxona/photo2.webp" },
    { id: 3, name: "Aerogril Tefal Easy Fry Silence EY5568E0", oy: "281 276 so'm / oyiga", narx: "2 599 000 so'm", img: "/oshxona/photo3.webp" },
    { id: 4, name: "Aerogril Tefal Dual Easy Fry EY9428E0", oy: "367 856 so'm / oyiga", narx: "3 399 000 so'm", img: "/oshxona/photo4.webp" },
    { id: 5, name: "Aerogril Tefal Easy Fry Infrared EY831GE0", oy: "216 341   so'm / oyiga", narx: "1 199 000 so'm", img: "/oshxona/photo5.webp" },
  ];
  return (
    <div>
          <p className="text-blue-950 font-bold text-2xl mt-2 ">Oshxonangiz uchun</p><br />
          <div className="grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2">
            {oshxona.map((item) => (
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

export default Oshxona
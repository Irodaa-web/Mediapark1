import React from 'react'
import { SlBasket } from "react-icons/sl";
function Sovutish() {
      const sovutish = [
    { id: 2, name: "Konditsioner SHIVAKI ELEGANT 12BE INVERTER - Toshkentda", oy: "444 155 so'm / oyiga", narx: "4 104 000 so'm", img: "/konditsioner/photo2.webp" },
    { id: 3, name: "Konditsioner AVALON BRUSSEL AW12BE INVERTER", oy: "578 029 so'm / oyiga", narx: "5 341 000 so'm", img: "/konditsioner/photo3.webp" },
    { id: 4, name: "Konditsioner Artel Shahrisabz S FDI 12BE Inverter", oy: "462 878 so'm / oyiga", narx: "4 277 000 so'm", img: "/konditsioner/photo4.webp" },
    { id: 5, name: "Konditsioner SHIVAKI ELEGANT 12BE INVERTER", oy: "444 155 so'm / oyiga", narx: "4 104 000 so'm", img: "/konditsioner/photo1.webp" },
    { id: 1, name: "Split-tizim ARTEL MARVARID 12BE INVERTER", oy: "410 064 so'm / oyiga", narx: "3 789 000 so'm", img: "/konditsioner/photo1.webp" },
  ];
  return (
    <div>
              <p className="text-blue-950 font-bold text-2xl mt-2 ">Aqlli sovutish</p><br />
              <div className="grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2">
                {sovutish.map((item) => (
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

export default Sovutish
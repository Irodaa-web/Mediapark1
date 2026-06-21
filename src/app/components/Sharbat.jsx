import React from 'react'
import { SlBasket } from "react-icons/sl";

function Sharbat() {
      const sharbat = [
    { id: 1, name: "Sharbat chiqargich Moulinex ZU420E10", oy: "227 164 so'm / oyiga", narx: "2 099 000 so'm", img: "/sharbat/photo1.webp" },
    { id: 2, name: "Sharbat chiqargich Moulinex JU550D10", oy: "224 025 so'm / oyiga", narx: "2 070 000 so'm", img: "/sharbat/photo2.webp" },
    { id: 3, name: "Sharbat chiqargich NUTRIBULLET NBJ200G", oy: "205 519 so'm / oyiga", narx: "1 899 000 so'm", img: "/sharbat/photo3.webp" },
    { id: 4, name: "Sharbat chiqargich Moulinex ZU600110", oy: "292 099 so'm / oyiga", narx: "2 699 000 so'm", img: "/sharbat/photo4.webp" },
    { id: 5, name: "Sharbat chiqargich Kenwood JMP601SI", oy: "243 398 so'm / oyiga", narx: "2 249 000 so'm", img: "/sharbat/photo5.webp" },
  ];
  return (
    <div>
            <p className="text-blue-950 font-bold text-2xl mt-2 ">Har kun uchun yangi sharbat</p><br />
              <div className="grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2">
                {sharbat.map((item) => (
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

export default Sharbat
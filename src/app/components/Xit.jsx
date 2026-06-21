import React from 'react'
import { SlBasket } from "react-icons/sl";

function Xit() {
    const xit = [
    { id: 1, name: "Kir yuvish mashinasi LG F2V5PS0W", oy: "741 341 so'm / oyiga", narx: "6 850 000 so'm", img: "/xit/photo1.webp" },
    { id: 2, name: "Televizor Hisense 55E7Q", oy: "553 137 so'm / oyiga", narx: "5 111 000 so'm", img: "/xit/photo2.webp" },
    { id: 3, name: "Smartfon Samsung Galaxy A17 128GB Black", oy: "281 709 so'm / oyiga", narx: "2 603 000 so'm", img: "/xit/photo3.webp" },
    { id: 4, name: "Smartfon Apple iPhone 17 Pro Max 256 GB Silver", oy: "2 272 616 so'm / oyiga", narx: "20 999 000 so'm", img: "/xit/photo4.webp" },
    { id: 5, name: "Sovitkich LG GC-B459FN", oy: "939 717 so'm / oyiga", narx: "8 683 000 so'm", img: "/xit/photo5.webp" },
  ];
  return (
    <div>
        <p className="text-blue-950 font-bold text-2xl mt-2 ">Sotuv xitlari</p><br />
              <div className="grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2">
                {xit.map((item) => (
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

export default Xit
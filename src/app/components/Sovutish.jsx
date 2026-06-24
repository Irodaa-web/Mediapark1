"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { SlBasket } from "react-icons/sl";
import { IoIosHeart } from "react-icons/io";
import { LuGitCompareArrows } from "react-icons/lu";

import { useFavorite } from "../context/FavoriteContext";
import { useCompare } from "../context/CompareContext";
function Sovutish() {
    const { toggleFavorite, favorites } = useFavorite();
  const { compare, toggleCompare } = useCompare();
      const sovutish = [
    { id: 1, name: "Konditsioner SHIVAKI ELEGANT 12BE INVERTER - Toshkentda", oy: "444 155 so'm / oyiga", narx: "4 104 000 so'm", img: "/konditsioner/photo2.webp" },
    { id: 2, name: "Konditsioner AVALON BRUSSEL AW12BE INVERTER", oy: "578 029 so'm / oyiga", narx: "5 341 000 so'm", img: "/konditsioner/photo3.webp" },
    { id: 3, name: "Konditsioner Artel Shahrisabz S FDI 12BE Inverter", oy: "462 878 so'm / oyiga", narx: "4 277 000 so'm", img: "/konditsioner/photo4.webp" },
    { id: 4, name: "Konditsioner SHIVAKI ELEGANT 12BE INVERTER", oy: "444 155 so'm / oyiga", narx: "4 104 000 so'm", img: "/konditsioner/photo1.webp" },
    { id: 5, name: "Split-tizim ARTEL MARVARID 12BE INVERTER", oy: "410 064 so'm / oyiga", narx: "3 789 000 so'm", img: "/konditsioner/photo1.webp" },
  ];
  return (
           <div>
              <p className="text-blue-950 font-bold text-2xl mt-2 ml-3">Sovutish</p>
              <br />
        
              <div className="w-[98%] mx-auto grid lg:grid-cols-5 md:grid-cols-3 grid-cols-2 ">
                {sovutish.map((item) => {
        
                  const isFav = favorites.some((f) => f.id === item.id);
        
                  const isCompared = compare.some((p) => p.id === item.id);
        
                  return (
                    <div
                      key={item.id}
                      className="relative group border border-gray-300 max-w-60 rounded-2xl pl-3 text-[13px] pb-3"
                    >
        
                      <img src={item.img} alt="error" className="w-[90%]  h-45 mt-2 mx-auto block" />
        
                      <p className="text-gray-800 line-clamp-2 min-h-[48px] ">{item.name}</p>
                      <p className="oy px-3 py-1">{item.oy}</p><br /><br />
                      <p className="font-medium text-[16px]">{item.narx}</p>
        
                      <button className="basket">
                        <SlBasket className="text-white ml-2" />
                      </button>
        
                      <button
                        onClick={() => toggleFavorite(item)}
                        className={`absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition bg-gray-200 p-1 rounded-xl ${isFav ? "text-red-500 opacity-100 bg-transparent" : "text-gray-400"
                          }`}
                      >
                        <IoIosHeart className="text-xl" />
                      </button>
                      <button
                        onClick={() => toggleCompare(item)}
                        className={`absolute top-2 right-10 opacity-0 group-hover:opacity-100 transition bg-gray-200 p-1 rounded-xl ${isCompared ? "text-blue-600 opacity-100 bg-transparent" : "text-gray-400"
                          }`}
                      >
                        <LuGitCompareArrows className="text-xl"/>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
  )
}

export default Sovutish
import { SlBasket } from "react-icons/sl";
import { useFavorite } from "../context/FavoriteContext";
import { IoIosHeart } from "react-icons/io";

import { LuGitCompareArrows } from "react-icons/lu";
import { useCompare } from "../context/CompareContext";



function Televizor() {
  const { toggleFavorite, favorites } = useFavorite();
  const { compare, toggleCompare } = useCompare();
     
  const tv = [
    { id: 1, name: "Televizor Artel Prime Edition Google Tv UHD A55MQ9700 - Toshkentda", oy: "541 125 so'm / oyiga", narx: "5 000 000 so'm", img: "/televizorlar/photo1.webp" },
    { id: 2, name: "Televizor Smart TV LG Nanocell AI NANO80 50NANO80A6B", oy: "687228 so'm / oyiga", narx: "6 350 000 so'm", img: "/televizorlar/photo2.webp" },
    { id: 3, name: "Televizor Samsung Vision AI Smart TV QE55Q7FAAUXUZ - Toshkentda", oy: "757 575 so'm / oyiga", narx: "7 000 000 so'm", img: "/televizorlar/photo3.webp" },
    { id: 4, name: "Televizor LG Nanocell AI 4K 50NANO81A6A - Toshkentda", oy: "687 228 so'm / oyiga", narx: "6 350 000 so'm", img: "/televizorlar/photo4.webp" },
    { id: 5, name: "Televizor Artel Prime Edition Google Tv UHD A55MQ9700 - Toshkentda", oy: "482  so'm / oyiga", narx: "4 460 000 so'm", img: "/televizorlar/photo5.webp" },
  ];
  return (
        <div>
          <p className="text-blue-950 font-bold text-2xl mt-2 ml-3">Televizorlar</p>
          <br />
    
          <div className="w-[98%] mx-auto grid lg:grid-cols-5 md:grid-cols-3 grid-cols-2 ">
            {tv.map((item) => {
    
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

export default Televizor
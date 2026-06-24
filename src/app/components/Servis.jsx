import { SlBasket } from "react-icons/sl";
import { useFavorite } from "../context/FavoriteContext";
import { IoIosHeart } from "react-icons/io";

import { LuGitCompareArrows } from "react-icons/lu";
import { useCompare } from "../context/CompareContext";

function Servis() {
  const { toggleFavorite, favorites } = useFavorite();
  const { compare, toggleCompare } = useCompare();
  const servis = [
    { id: 1, name: "O‘rnatib berish Pishirish paneli", oy: "16 233 so'm / oyiga", narx: "150 000 so'm", img: "/servis/photo1.webp" },
    { id: 2, name: "O‘rnatib berish Dudburon", oy: "16 233 so'm / oyiga", narx: "150 000 so'm", img: "/servis/photo2.webp" },
    { id: 3, name: "O‘rnatib berish Kir yuvish mashinasi", oy: "16 233 so'm / oyiga", narx: "150  000 so'm", img: "/servis/photo3.webp" },
    { id: 4, name: "O‘rnatib berish Televizor", oy: "21 645 so'm / oyiga", narx: "200 000 so'm", img: "/servis/photo4.webp" },
    { id: 5, name: "O‘rnatib berish Konditsioner 9-12-18", oy: "64 935 so'm / oyiga", narx: "600 000 so'm", img: "/servis/photo5.webp" },
  ];
  return (
    <div>
      <p className="text-blue-950 font-bold text-2xl mt-2 ml-3">Servis xizmati</p>
      <br />

      <div className="w-[98%] mx-auto grid lg:grid-cols-5 md:grid-cols-3 grid-cols-2 ">
        {servis.map((item) => {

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
                <LuGitCompareArrows className="text-xl" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  )
}

export default Servis
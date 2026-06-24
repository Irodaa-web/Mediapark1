import { SlBasket } from "react-icons/sl";
import { useFavorite } from "../context/FavoriteContext";
import { IoIosHeart } from "react-icons/io";

import { LuGitCompareArrows } from "react-icons/lu";
import { useCompare } from "../context/CompareContext";

function Oshxona() {
  const { toggleFavorite, favorites } = useFavorite();
  const { compare, toggleCompare } = useCompare();
  const oshxona = [
    { id: 1, name: "Aerogril TEFAL EY245B10", oy: "194 696 so'm / oyiga", narx: "1 799 000 so'm", img: "/oshxona/photo1.webp" },
    { id: 2, name: "Aerogril TEFAL EY505D15", oy: "248 809 so'm / oyiga", narx: "2 299 000 so'm", img: "/oshxona/photo2.webp" },
    { id: 3, name: "Aerogril Tefal Easy Fry Silence EY5568E0", oy: "281 276 so'm / oyiga", narx: "2 599 000 so'm", img: "/oshxona/photo3.webp" },
    { id: 4, name: "Aerogril Tefal Dual Easy Fry EY9428E0", oy: "367 856 so'm / oyiga", narx: "3 399 000 so'm", img: "/oshxona/photo4.webp" },
    { id: 5, name: "Aerogril Tefal Easy Fry Infrared EY831GE0", oy: "216 341   so'm / oyiga", narx: "1 199 000 so'm", img: "/oshxona/photo5.webp" },
  ];
  return (
    <div>
      <p className="text-blue-950 font-bold text-2xl mt-2 ml-3">Oshxona</p>
      <br />

      <div className="w-[98%] mx-auto grid lg:grid-cols-5 md:grid-cols-3 grid-cols-2 ">
        {oshxona.map((item) => {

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

export default Oshxona
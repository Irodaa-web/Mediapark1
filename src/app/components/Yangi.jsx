import { SlBasket } from "react-icons/sl";
import { useFavorite } from "../context/FavoriteContext";
import { IoIosHeart } from "react-icons/io";

import { LuGitCompareArrows } from "react-icons/lu";
import { useCompare } from "../context/CompareContext";

function Yangi() {
  const { toggleFavorite, favorites } = useFavorite();
  const { compare, toggleCompare } = useCompare();

  const yangi = [
    { id: 1, name: "Smartfon Xiaomi 17T 12/256 Black - Toshkentda", oy: "822 201 so'm / oyiga", narx: "7 599 000 so'm", img: "/yangiliklar/photo1.webp" },
    { id: 2, name: "Smartfon HONOR 600 8/256GB Orange - Toshkentda", oy: "733 440 so'm / oyiga", narx: "6 777 000 so'm", img: "/yangiliklar/photo2.webp" },
    { id: 3, name: "Konstruktor LEGO Editions 43020 FIFA Jahon chempionati rasmiy ", oy: "470 778 so'm / oyiga", narx: "4 350 000 so'm", img: "/yangiliklar/photo3.webp" },
    { id: 4, name: "Konditsioner LG WZ12AWN Inverter Pro - Toshkentda", oy: "599 391 so'm / oyiga", narx: "5 543 000 so'm", img: "/yangiliklar/photo4.webp" },
    { id: 5, name: "Qahva mashinasi DeLonghi Eletta Ultra ECAM470.85.MB - Toshkentda", oy: "1 688 201 so'm / oyiga", narx: "15 599 000 so'm", img: "/yangiliklar/photo5.webp" },
  ];

  return (
    <div>
      <p className="text-blue-950 font-bold text-2xl mt-2 ml-3">Yangiliklar</p>
      <br />

      <div className="w-[98%] mx-auto grid lg:grid-cols-5 md:grid-cols-3 grid-cols-2 gap-5 ">
        {yangi.map((item) => {

          const isFav = favorites.some((f) => f.id === item.id);

          const isCompared = compare.some((p) => p.id === item.id);

          return (
            <div
              key={item.id}
              className="relative group border border-gray-300 max-w-60 rounded-2xl pl-3 text-[13px] pb-3"
            >

              <img src={item.img} alt="error" className="h-45 mt-2 mx-auto block" />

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
  );
}

export default Yangi;
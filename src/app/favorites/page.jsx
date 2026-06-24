"use client";

import { useFavorite } from "../context/FavoriteContext";
import { SlBasket } from "react-icons/sl";

export default function FavoritesPage() {
  const { favorites } = useFavorite();

  return (
    <div className="w-[98%] mx-auto py-10 mt-20" >
      <h1 className="text-3xl font-bold text-blue-950 mb-4">
        Sevimlilar
      </h1>

      {favorites.length === 0 ? (
        <p className="text-gray-500">
          Hozircha sevimli mahsulotlar yo'q
        </p>
      ) : (
        <div className="grid lg:grid-cols-5 md:grid-cols-3 grid-cols-2 gap-4">
          {favorites.map((item) => (
            <div
              key={item.id}
              className="border border-gray-300 rounded-2xl p-2 relative"
            >
              <img
                src={item.img}
                alt={item.name}
                className="h-45 mx-auto"
              />

              <p className="text-gray-800 mt-3">
                {item.name}
              </p>

              <p className="oy mt-3">
                {item.oy}
              </p>

              <p className="narx mt-4">
                {item.narx}
              </p>

              <button className="basket">
                <SlBasket className="text-white ml-2" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
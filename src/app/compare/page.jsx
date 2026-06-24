"use client";

import { useCompare } from "../context/CompareContext";
import { SlBasket } from "react-icons/sl";

export default function ComparePage() {
  const { compare } = useCompare();

  return (
     <div className="w-[98%] mx-auto py-10 mt-20" >
       <h1 className="text-3xl font-bold text-blue-950 mb-4">
         Taqqoslash
       </h1>
 
       {compare.length === 0 ? (
         <p className="text-gray-500">
           Hozircha taqqoslash uchun mahsulotlar tanlanmagan.
         </p>
       ) : (
         <div className="grid lg:grid-cols-5 md:grid-cols-3 grid-cols-2 gap-4">
           {compare.map((item) => (
             <div
               key={item.id}
               className="border border-gray-300 rounded-2xl p-2 relative"
             >
                 <img src={item.img} alt="error" className="h-45 mt-2 mx-auto block" />

              <p className="text-gray-800 line-clamp-2 min-h-[48px] ">{item.name}</p>
              <p className="oy px-3 py-1">{item.oy}</p><br /><br />
              <p className="font-medium text-[16px]">{item.narx}</p>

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
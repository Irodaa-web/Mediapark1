import React from 'react'
import { TbTruckDelivery } from "react-icons/tb";
import { IoSettingsOutline } from "react-icons/io5";
import { MdRadio } from "react-icons/md";
import { FaShop } from "react-icons/fa6";
import { TbCoins } from "react-icons/tb";
import { BsCreditCard2Back } from "react-icons/bs";
import { TbCirclePercentage } from "react-icons/tb";
import { MdAccessTime } from "react-icons/md";
import { SiTicktick } from "react-icons/si";
import { LuBriefcaseBusiness } from "react-icons/lu";

function Mediapark2() {
     const delivery = [
    { id: 1, title: "Sifatli yetkazib berish xizmati", description: "Buyurtmangiz siz istagan vaqtda ishonchli va xavfsiz yetkazib beriladi.", icon: TbTruckDelivery },
    { id: 2, title: "Cheklovlarsiz to'lov usuli", description: "Xaridlar uchun nafaqat mahalliy pul oʻtkazish tizimlari orqali, balki VISA va Mastercard bilan", icon: TbTruckDelivery },
    { id: 3, title: "Kafolat va ishonchli xizmat", description: "Mediapark barcha mahsulotlari uchun 1 yil davomida bepul ta'mirlash va yetkazib", icon: IoSettingsOutline },
    { id: 4, title: "Hamyonbop narxlar", description: "Barcha mahsulotlarni bozorda bemalol raqobat qila oladigan narxlarda topishingiz mumkin.", icon: MdRadio },
    { id: 5, title: "Butun O'zbekiston bo'ylab doʻkonlar", description: "Respublika boʻyicha jami 38 ta Mediapark savdo nuqtasi boʻlib, siz oʻzingizga eng yaqin", icon: FaShop },
    { id: 6, title: "Katta aksiya va chegirmalar", description: "Mijozlar uchun doimiy kunlik chegirma va har oyda yirik aksiyalar taqdim etiladi.", icon: TbCoins },
    { id: 7, title: "Boʻlib toʻlash imkoniyati", description: "Istagan mahsulotingizni hoziroq xarid qilib, pulini esa bemalol boʻlib toʻlashingiz mumkin.", icon: BsCreditCard2Back },
    { id: 8, title: "Doʻkondan olib ketish", description: "Mahsulotni onlayn xarid qilib, oʻzingizga qulay vaqtda doʻkonning oʻzidan olib ketishingiz", icon: TbCirclePercentage },
    { id: 9, title: "Mahsulotlarni almashtirish yoki qaytarish imkoni", description: "Agar mahsulotda biror nuqson topilsa, siz uni boshqasiga almashtirishingiz yoki", icon: MdAccessTime },
    { id: 10, title: "Sifatli xizmat koʻrsatish", description: "Xizmat sifatini yaxshilash uchun konsultantlarimiz har oy maxsus treninglarda", icon: SiTicktick },
    { id: 11, title: "Oldindan buyurtma berish", description: "Mediapark orqali eng yangi mahsulotlarga oldindan buyurtma berishingiz mumkin.", icon: LuBriefcaseBusiness },
  ];
    
  return (
    <div>
          <p className="text-blue-950 font-bold text-2xl mt-2 ">Nega aynan Mediapark</p><br />
      <div className="grid lg:grid-cols-6 md:grid-cols-4 sm:grid-cols-3 xs:grid-cols-2 gap-3">
        {delivery.map((item) => {
          const Icon = item.icon;
          return (

            <div key={item.id} className="rounded-2xl border-2 border-gray-200 py-2 px-4">
              <div className="bg-red-200 w-10 h-10 rounded-xl flex items-center "><Icon className="text-red-600 text-2xl ml-2" /></div>
              <p className="bold">{item.title}</p>
              <p className="text">{item.description}</p>
            </div>);
        })}
      </div>
    </div>
  )
}

export default Mediapark2
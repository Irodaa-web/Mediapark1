
  import { SlBasket } from "react-icons/sl";

function Yangi() {
     const yangi = [
    { id: 1, name: "Smartfon Xiaomi 17T 12/256 Black - Toshkentda", oy: "822 201 so'm / oyiga", narx: "7 599 000 so'm", img: "/yangiliklar/photo1.webp" },
    { id: 2, name: "Smartfon HONOR 600 8/256GB Orange - Toshkentda", oy: "733 440 so'm / oyiga", narx: "6 777 000 so'm", img: "/yangiliklar/photo2.webp" },
    { id: 3, name: "Konstruktor LEGO Editions 43020 FIFA Jahon chempionati rasmiy ", oy: "470 778 so'm / oyiga", narx: "4 350 000 so'm", img: "/yangiliklar/photo3.webp" },
    { id: 4, name: "Konditsioner LG WZ12AWN Inverter Pro - Toshkentda", oy: "599 391 so'm / oyiga", narx: "5 543 000 so'm", img: "/yangiliklar/photo4.webp" },
    { id: 5, name: "Qahva mashinasi DeLonghi Eletta Ultra ECAM470.85.MB - Toshkentda", oy: "1 688 201 so'm / oyiga", narx: "15 599 000 so'm", img: "/yangiliklar/photo5.webp" },
  ]
  return (
    <div>
           <p className="text-blue-950 font-bold text-2xl mt-2 ">Yangiliklar</p><br />
        
              <div className="grid lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2">
                {yangi.map((item) => (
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

export default Yangi
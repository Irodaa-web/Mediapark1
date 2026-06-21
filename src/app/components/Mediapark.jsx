import { FaArrowRight } from "react-icons/fa";

function Mediapark() {
    const items = [
        { id: 1, name: " Smartfonlar", img: "smartfonlar.webp" },
        { id: 2, name: " Konditsionerlar", img: "konditsioner.webp" },
        { id: 3, name: " Sovutgichlar", img: "muzlatkich.webp" },
        { id: 4, name: " Televizorlar", img: "televizor.webp" },
        { id: 5, name: " Changyutkichlar", img: "changyutkichlar.webp" },
    ];

     const items1 = [
    { id: 1, name: " Sharbat siqqichlar", img: "blender.webp" },
    { id: 2, name: " Suv uchun kulerlar", img: "kuler.webp" },
    { id: 3, name: " Elektr choynaklar", img: "tefal.webp" },
  ]
    return (
        <div>
            <p className="text-blue-950 font-bold text-2xl mt-2 ">Mediapark - O'zbekistondagi maishiy texnika va elektronika eksperti</p><br />
            <div className="grid grid-cols-5 gap-4">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className="h-[90px] bg-gray-100 rounded-3xl flex items-center justify-between px-4 "
                    >
                        <p>{item.name}</p>

                        <img
                            src={item.img}
                            alt={item.name}
                            className="w-10 h-10 object-contain"
                        />
                    </div>
                ))}</div>

            <div className="grid grid-cols-4 gap-4 mt-3 ">
                {items1.map((item) => (
                    <div
                        key={item.id}
                        className="h-[90px] bg-gray-100 rounded-3xl flex items-center justify-between px-4 "
                    >
                        <p>{item.name}</p>

                        <img
                            src={item.img}
                            alt={item.name}
                            className="w-10 h-10 object-contain"
                        />
                    </div>

                ))}
                <div className="h-[90px] bg-gray-100 rounded-3xl flex items-center justify-between px-4">Barcha kategoriyalar <FaArrowRight /></div>
            </div>
        </div>
    )
}

export default Mediapark
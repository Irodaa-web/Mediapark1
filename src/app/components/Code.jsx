import React from 'react'
import Image from "next/image.js";

function Code() {
    const app = [
        { id: 1, logo: "/apple.svg", name: "" },
        { id: 2, logo: "/apple.svg", name: "" },
        { id: 3, logo: "/apple.svg", name: "" },
    ];
    return (
        <div className="w-[101%] -ml-3 pl-10 bg-gray-100  border-gray-100 lg:flex justify-between place-items-end md:inline-block sm:inline-block ">
            <div className="md:mr-60 sm:mr-60"><p className="text-[35px] font-bold pt-10"><span className="text-red-600">MEDIA</span><span className="text-blue-950">PARK</span></p>
                <p className="text-blue-950 font-bold text-3xl mt-15 leading-[40px]" >Sizning doʻkoningiz endi<br /> doimo yoningizda!</p>
                <p className="text-gray-600 mt-3">Smartfonlar, planshetlar va eng soʻnggi<br /> elektronika mahsulotlarini Mediapark ilovasida <br />topishingiz mumkin.</p><br />
                <div className=" flex gap-4">
                    {app.map((item) => (
                        <Image src={item.logo} alt="error" key={item.id} width={130} height={50} />
                    ))}
                    <br /><br /><br /><br />
                </div>
                <Image src="/qr.svg" alt="error" width={220} height={120} className="float-right -mt-70 -mr-40 " />
            </div>
            <div>
                <Image src="/mobileApp.webp" alt="error" width={700} height={700} />
            </div>
        </div>
    )
}

export default Code
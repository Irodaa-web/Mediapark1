"use client"
import Link from 'next/link'

import { useState } from 'react';

function page() {
    const [showAll, setShowAll] = useState(false);

    const card = [
        { id: 1, name: "Rasmiylashtirish uchun faqat telefon raqami va STIR yetarli", img: "/installment/photo12.svg" },
        { id: 2, name: "Siz banklar taklif qilgan eng yaxshi xizmatni tanlaysiz", img: "/installment/photo13.svg" },
        { id: 3, name: "Barcha hamkor banklardan takliflar 5 daqiqada beriladi", img: "/installment/photo14.svg" },
    ];

    const phone = [
        { id: 1, name: "1. Oʻzingizga yoqqan mahsulotni tanlang, uni savatchaga joylashtiring", img: "installment/phone1.png" },
        { id: 2, name: "2. Xaridni rasmiylashtirish bosqichini boshlash uchun savatchaga kirib Rasmiylashtirish tugmasini bosing.", img: "installment/phone2.png" },
        { id: 3, name: "3. Qabul qiluvchini tanlang, uning ism-familiyasi va telefon raqamini kiritgach, Davom etish tugmasini bosing.", img: "installment/phone3.png" },
        { id: 4, name: "4. Mahsulot yetkazib berilishi kerak boʻlgan manzilni kiriting va Davom etish tugmasini bosing.", img: "installment/phone4.png" },
        { id: 5, name: "5. Boʻlib toʻlash uchun koʻrsatilgan variantlardan birini tanlang va Buyurtmani rasmiylashtirish tugmasini bosing.", img: "installment/phone5.png" },
        { id: 6, name: "6. Buyurtmani rasmiylashtirganingizdan soʻng u yetkazib beruvchiga yuboriladi va bu haqdagi maʼlumot ekraningizda koʻrinadi.", img: "installment/phone6.png" },
    ];
    const shart = [
        { id: 1, values: ["6, 12 oy", "500 000 so'mdan 20 000 000 so'mgacha", "To'lov muddati", "22 yoshdan 65 yoshgacha", "Oʻzbekiston fuqarosi", "Pasport, plastik karta",], img: "/installment/photo3.svg" },
        { id: 2, values: ["6, 12 oy", "500 000 so'mdan 20 000 000 so'mgacha", "To'lov muddati", "22 yoshdan 65 yoshgacha", "Oʻzbekiston fuqarosi", "Pasport, plastik karta",], img: "/installment/photo5.png" },
        { id: 3, values: ["6, 12 oy", "500 000 so'mdan 20 000 000 so'mgacha", "To'lov muddati", "22 yoshdan 65 yoshgacha", "Oʻzbekiston fuqarosi", "Pasport, plastik karta",], img: "/installment/photo6.png" },
        { id: 4, values: ["6, 12 oy", "500 000 so'mdan 20 000 000 so'mgacha", "To'lov muddati", "22 yoshdan 65 yoshgacha", "Oʻzbekiston fuqarosi", "Pasport, plastik karta",], img: "/installment/photo11.png" },
        { id: 5, values: ["6, 12 oy", "500 000 so'mdan 20 000 000 so'mgacha", "To'lov muddati", "22 yoshdan 65 yoshgacha", "Oʻzbekiston fuqarosi", "Pasport, plastik karta",], img: "/installment/photo4.png" },
    ];
    const labels = [
        "Bo'lib to'lash muddati:",
        "Limit summasi:",
        "So'ndirish:",
        "Yosh chegaralari:",
        "Yashash joyi:",
        "Hujjatlar:",
    ];
    return (
        <div>
            <div className='flex gap-3 ml-3'>
                <Link href="/" className=' px-2 py-1 mt-25 rounded-sm bg-gray-100 text-[13px] text-gray-600'>Asosiy sahifa/ </Link>
                <p className=' px-2 py-1 mt-25 rounded-sm bg-gray-100 text-[13px]'>Bizning do'konlarimiz</p>
            </div><br /><br />

            <img src="/installment/photo1.jpg" alt="error" className='w-[98%] ml-[1%] rounded-xl' /><br /><br /><br />
            <p className='text-4xl font-bold  text-center '>Qulay tarzda boʻlib toʻlash</p><br /><br />
            <img src="/installment/photo2.jpg" alt="error" className='w-[98%] ml-[1%] rounded-xl' /><br /><br />
            <p className='text-4xl font-bold  text-center '>Biz 40 dan ortiq top kompaniyalar bilan hamkorlik qilamiz.</p><br /><br />
            <div className='grid grid-cols-5 '>
                <img src="/installment/photo3.svg" alt="error" className=' w-45 h-13' />
                <img src="/installment/photo11.png" alt="error" className=' w-45 h-13' />
                <img src="/installment/photo4.png" alt="error" className=' w-45 h-13' />
                <img src="/installment/photo5.png" alt="error" className=' w-45 h-13' />
                <img src="/installment/photo6.png" alt="error" className=' w-45 h-13' />
            </div><br />
            <div className='grid grid-cols-4 w-[80%] ml-[10%]'>
                <img src="/installment/photo7.svg" alt="error" className=' w-45 h-20' />
                <img src="/installment/photo8.svg" alt="error" className=' w-45 h-20' />
                <img src="/installment/photo9.svg" alt="error" className=' w-45 h-20' />
                <img src="/installment/photo10.svg" alt="error" className=' w-45 h-20' />
            </div><br /><br />
            <p className='text-4xl font-bold  text-center '>Nega Mediaparkda to‘lov yoki muddatli to‘lov bilan xarid qilish qulay?</p><br /><br />
            <div className='w-[98%] ml-[1%] grid lg:grid-cols-3 gap-5'>
                {card.map((item) => {
                    return (
                        <div key={item.id} className='border border-gray-300 rounded-xl text-center p-15 hover:border-red-500 transition-transform duration-300 hover:scale-105'>
                            <p className='text-2xl font-bold'>{item.name}</p>
                            <img src={item.img} alt="error" className='w-[100%]   h-70' />
                        </div>
                    )
                })}
            </div><br /><br />
            <p className='text-4xl font-bold  text-center '>Toʻlovni rasmiylashtirish uchun:</p><br /><br />
            <div className='w-[80%] ml-[10%] grid  grid-cols-2 lg:grid-cols-3 gap-20'>
                {phone.map((item) => {
                    return (
                        <div key={item.id} className=' rounded-2xl'>
                            <img src={item.img} alt="error" className='h-130' />
                            <p className='font-bold '>{item.name}</p>
                        </div>
                    )
                })}
            </div><br /><br />
            <p className='text-4xl font-bold  text-center '>Muddatli toʻlov shartlari</p><br /><br />
            {/* Birinchi 3 ta card */}
            <div className='grid  grid-cols-2 lg:grid-cols-3 gap-5 w-[98%] ml-[1%]'>
                {shart.slice(0, 3).map((item) => (
                    <div key={item.id} className='border border-gray-300 rounded-3xl p-5'>
                        <img src={item.img} alt="error" className='mx-auto h-20' />

                        {labels.map((label, index) => (
                            <div
                                key={index}
                                className="grid grid-cols-[200px_1fr] mb-3 text-[14px]"
                            >
                                <p className="text-gray-500">{label}</p>
                                <p className="font-medium">{item.values[index]}</p>
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            {showAll && (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 w-[98%] ml-[1%] mt-5">
                    {shart.slice(3).map((item) => (
                        <div
                            key={item.id}
                            className="border border-gray-300 rounded-3xl p-5"
                        >
                            <img src={item.img} alt="error" className="mx-auto h-20" />

                            {labels.map((label, index) => (
                                <div
                                    key={index}
                                    className="grid grid-cols-[200px_1fr] mb-3 text-[14px]"
                                >
                                    <p className="text-gray-500">{label}</p>
                                    <p className="font-medium">{item.values[index]}</p>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            )}F

            <button
                onClick={() => setShowAll(!showAll)}
                className="px-3 py-4 bg-red-600 text-white rounded-lg block mx-auto  mt-10"
            >
                {showAll ? "Yashirish" : "Ko'proq ma'lumot"}
            </button>

        </div>
    )
}

export default page
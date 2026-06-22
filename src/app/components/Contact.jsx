import React from 'react'
import { IMaskInput } from "react-imask";

import { MdOutlineLocalPhone } from "react-icons/md";
import { IoMdTime } from "react-icons/io";
import { IoLocationOutline } from "react-icons/io5";

import { useState } from 'react';

import emailjs from "@emailjs/browser";


function Contact() {

        
        const [name, setName] = useState("");
        const [phone, setPhone] = useState("");
        const [message, setMessage] = useState("");
        const [checked, setChecked] = useState(false);
        const [error, setError] = useState(false);
    
      const handleSubmit = async (e) => {
  e.preventDefault();

  if (!checked) {
    setError(true);
    return;
  }

  try {
    await emailjs.send(
      "service_iroda",
      "template_hygjqe4",
      {
        name: name,
        phone: phone,
        message: message,
      },
      "MlpFVrCJfbuR62AGT"
    );

    alert("Ma'lumot yuborildi!");

    setName("");
    setPhone("");
    setMessage("");
    setChecked(false);
  } catch (error) {
    console.log(error);
    alert("Xatolik yuz berdi");
  }
};
    
      const raqam = [
        { id: 1, name: "Telefon(09:00 dan 21:00 gacha)", title: "+998 71 203-33-33", icon: MdOutlineLocalPhone },
        { id: 2, name: "Ish vaqti:", title: "Dsh-Yak: 09:00 - 21:00", icon: IoMdTime },
        { id: 3, name: "Ofis manzili", title: "Toshkent shahar, Shayxontohur tumani, Qoratosh 11A.", icon: IoLocationOutline },
    ];
  return (
   
                <div className='w-[99%] ml-[0.5%] bg-white rounded-xl pb-10 mt-4     flex flex-col md:flex-row'>
                <div className='   p-10 '>
                    <p className='text-blue-950 font-bold text-4xl'>Savollar. Takliflar.<br /> Shikoyatlar</p><br />
                    <p className='font-medium text-gray-600'>Bizga yozing. Biz sizning xabaringizni qabul qilishdan xursand bo'lamiz.</p>

                    <div className=' flex flex-col gap-5'>
                        {raqam.map((item) => {
                            const Icon = item.icon
                            return (
                                <div key={item.id} className='flex  gap-5 mt-7 ' >
                                    <div className='border border-gray-200 p-3 rounded-full'>  <Icon className='text-red-600 text-2xl  ' /></div>
                                    <div>
                                        <p className='text-xl font-bold text-blue-950 '> {item.name}</p>
                                        <p className='text-gray-600 font-semibold'>{item.title}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div></div>


                <div className='lg:w-[50%] w-[100%] border p-5 '>
                    <form onSubmit={handleSubmit} className="  p-8 shadow-xl rounded-xl bg-white ">
                        <label htmlFor="name" className="font-medium text-[14px]">
                            Ism<span className='text-red-600'>*</span>
                        </label>
                        <br />

                        <input
                            id="name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Ismingizni kiriting"
                            className="border border-gray-300 rounded-xl px-5 py-2 w-full mt-2"
                            required
                        />

                        <br />
                        <br />

                        <label className="font-medium text-[14px]">
                            Telefon<span className='text-red-600'>*</span>
                        </label>
                        <br />

                        <IMaskInput
                            mask="+998 00 000 00 00"
                            value={phone}
                            onAccept={(value) => setPhone(value)}
                            placeholder="+998 90 123 45 67"
                            lazy={false}
                            placeholderChar="_"
                            className="border border-gray-300 p-3 rounded-lg w-full mt-2"
                            required
                        />

                        <br />
                        <br />

                        <label className="font-medium text-[14px]">
                            Xabarlar <span className='text-red-600'>*</span>
                        </label>
                        <br />

                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="border w-full border-gray-300 h-20 rounded-xl p-3 mt-2"
                            required
                        />

                        <br />
                        <br />

                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="check"
                                className="accent-red-600 w-5 h-5"
                                checked={checked}
                                onChange={(e) => {
                                    setChecked(e.target.checked);
                                    setError(false);
                                }}
                            />

                            <label
                                htmlFor="check"
                                className="font-medium text-[14px]"
                            >
                                Maxfiylik siyosatiga rozilik bildirasizmi?
                            </label>
                        </div>

                        {error && (
                            <p className="text-red-600 text-sm mt-2">
                                Rozilikni qabul qiling
                            </p>
                        )}

                        <button
                            type="submit"
                            className="bg-red-600 text-white px-4 py-4  mt-4 w-full rounded-xl font-bold text-[13px]"
                        >
                            Yuborish
                        </button>
                    </form>



                </div>
            </div>
  )
}

export default Contact
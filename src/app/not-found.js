import React from 'react'
import Link from 'next/link'

function Error() {
  return (
    
    <div>
         <style>{`
        footer {
          display: none;
        }
      `}</style>
        <div className='w-140 min-h-screen  mt-10 ml-1 text-center ml-85'>
        <img src="404.jpg" alt="error" className='w-140 h-120 ' />
        <p className='font-bold text-blue-950 text-xl'>Voy, nimadur xato ketdi :(</p><br />
        <p className='text-gray-600 font-semibold'>Noqulayliklar uchun uzr so'raymiz va muammoni<br/> tez orada hal qilamiz. Iltimos, birozdan keyin <br/>qayta urinib koʻring.</p><br />
       <Link href="/" className='bg-red-600 text-white  px-15 py-3 rounded-xl '>Qayta yuklash</Link>
    </div></div>
  )
}

export default Error
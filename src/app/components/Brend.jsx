import React from 'react'


function Brend() {
    
  const brend = [
    { id: 1, img: "/brendlar/photo1.webp" },
    { id: 2, img: "/brendlar/photo2.png" },
    { id: 3, img: "/brendlar/photo3.webp" },
    { id: 4, img: "/brendlar/photo4.webp" },
    { id: 5, img: "/brendlar/photo5.png" },
    { id: 6, img: "/brendlar/photo6.png" },
    { id: 7, img: "/brendlar/photo7.webp" },
    { id: 8, img: "/brendlar/photo8.png" },
    { id: 9, img: "/brendlar/photo9.webp" },
    { id: 10, img: "/brendlar/photo10.webp" },
    { id: 11, img: "/brendlar/photo11.webp" },
    { id: 12, img: "/brendlar/photo12.png" },
  ];
    
  return (
    <div>
            <p className="text-blue-950 font-bold text-2xl mt-2 ">Ommabop brendlar</p><br />
      <div className="grid lg:grid-cols-6 md:grid-cols-4 sm:grid-cols-3 xs:grid-cols-2 gap-3">
        {brend.map((item) => (
          <div key={item.id} className="rounded-2xl border-2 border-gray-200 py-2 px-4">
            <img src={item.img} alt="error" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Brend
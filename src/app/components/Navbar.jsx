"use client";
import Link from "next/link";
import { useFavorite } from "../context/FavoriteContext";
import { useCompare } from "../context/CompareContext";

import { useState, useEffect } from "react";
import { CiPhone } from "react-icons/ci";
import { IoLocationOutline } from "react-icons/io5";
import { HiMenuAlt3 } from "react-icons/hi";
import { IoIosSearch } from "react-icons/io";
import { FiBox } from "react-icons/fi";
import { LuGitCompareArrows } from "react-icons/lu";
import { SlBasket } from "react-icons/sl";
import { FaRegHeart } from "react-icons/fa";
import { IoPersonOutline } from "react-icons/io5";
import { FaChevronRight } from "react-icons/fa";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { IoClose } from "react-icons/io5";




const menu = [
  { id: 1, name: "Biz haqimizda", href: "/about" },
  { id: 2, name: "Mediablog", href: "/mediablog" },
  { id: 3, name: "Yetkazib berish", href: "/delivery" },
  { id: 4, name: "Do'konlar", href: "/stores" },
  { id: 5, name: "Muddatli to'lov", href: "/installment" },
  { id: 6, name: "Biz bilan bog'laning", href: "/contact" },
];

const words = [
  { id: 1, name: "Apple" },
  { id: 2, name: "Samsung" },
  { id: 3, name: "Smartfonlar" },
  { id: 4, name: "Konditsionerlar" },
  { id: 5, name: "Ventilyatorlar" },
  { id: 6, name: "Sharbat chiqargichlar" },
  { id: 7, name: "Sovutgichlar" },
  { id: 8, name: "Muzlatish kameralari" },
  { id: 9, name: "Noutbuklar" },
  { id: 10, name: "Televizorlar" },
  { id: 11, name: "Barcha tovarlar" }
];

const city = [
  { id: 1, name: "Toshkent" },
  { id: 2, name: "Toshkent viloyati" },
  { id: 3, name: "Jizzax viloyati" },
  { id: 4, name: "Namangan viloyati" },
  { id: 5, name: "Surxondaryo viloyati" },
  { id: 6, name: "Samarqand viloyati" },
  { id: 7, name: "Sirdaryo viloyati" },
  { id: 8, name: "Farg'ona viloyati" },
  { id: 9, name: "Xorazm viloyati" },
  { id: 10, name: "Navoiy viloyati" },
  { id: 11, name: "Qashqadaryo viloyati" },
  { id: 12, name: "Qoraqalpog'iston Respublikasi" },
  { id: 13, name: "Buxoro viloyati" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [popen, setpOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // Sidebar
  const [catalogOpen, setCatalogOpen] = useState(false);

  const [language, setLanguage] = useState("O'zbek");
  const { favorites } = useFavorite();
  const { compare } = useCompare();

  const words1 = [
    "Xiaomi",
    "Smartfonlar",
    "Televizorlar",
    "Artel",
    "Samsung",
    "MacBook",

  ];

  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Toshkent");

  useEffect(() => {
    const currentWord = words1[wordIndex];

    const timeout = setTimeout(
      () => {
        if (!deleting) {
          setText(currentWord.slice(0, text.length + 1));

          if (text === currentWord) {
            setTimeout(() => setDeleting(true), 1000);
          }
        } else {
          setText(currentWord.slice(0, text.length - 1));

          if (text === "") {
            setDeleting(false);
            setWordIndex((prev) => (prev + 1) % words1.length);
          }
        }
      },
      deleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex]);

  return (
    <nav>
      <div className=" flex justify-between ">

        <div className="gap-3 w-full flex    text-gray-600 mt-1 ">
          <div className="flex text"> <CiPhone className="text-base" /><p>+998 71 203 33 33</p></div>
          <div className="flex text"><IoLocationOutline className="text-base" /><p onClick={() => setpOpen(!popen)}>Toshkent</p></div></div>

        {popen && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm z-55 font-medium text-[12px] ">
            <div className="bg-white p-6 rounded-3xl w-96 max-h-[80vh] overflow-y-auto ">
              <div className="flex justify-between items-center border-none "> <h2 className="mb-4 text-[15px]">Shaharni tanlang</h2>
                <IoClose
                  onClick={() => setpOpen(false)}
                  className="  w-7 h-7  -mt-5"


                /></div>
              <div className="grid gap-3 ">
                {city.map((object) => (
                  <div
                    onClick={() => setSelectedCity(object.name)}
                    key={object.id}
                    className="w-full bg-gray-100 p-5 rounded-xl flex justify-between items-center"
                  >
                    <span>{object.name}</span>
                    <input
                      type="radio"
                      name="city"
                      checked={selectedCity === object.name}
                      onChange={() => setSelectedCity(object.name)}
                      className="w-4 h-4  accent-red-600"
                    />
                  </div>
                ))}
              </div>


            </div>
          </div>
        )}

        <div className="hidden lg:flex justify-between items-center gap-5  ">

          {menu.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="text  whitespace-nowrap "
            >
              {item.name}
            </Link>
          ))}

          <div className="relative z-52 text-[13px] text-gray-600 flex">
            <button
              onClick={() => setOpen(!open)}
              className="w-20 h-10"
            >
              {language} ⌵
            </button>

            {open && (
              <div className="absolute top-full right-0 mt-2 w-28 bg-white rounded-xl shadow-lg border ">

                <button
                  onClick={() => {
                    setLanguage("O'zbek");
                    setOpen(false);
                  }}
                  className="w-full h-10 flex justify-between items-center px-3"
                >
                  O'zbek
                  {language === "O'zbek" && "✓"}
                </button>

                <button
                  onClick={() => {
                    setLanguage("Русский");
                    setOpen(false);
                  }}
                  className="w-full h-10 flex justify-between items-center px-3"
                >
                  Русский
                  {language === "Русский" && "✓"}
                </button>

              </div>
            )}
          </div>

        </div>
        <button
          onClick={() => setMenuOpen(true)}
          className="lg:hidden text-3xl "
        >
          ☰
        </button>
        {/* Orqa fon */}
        <div
          onClick={() => setMenuOpen(false)}
          className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300
    ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible"}
    lg:hidden`}
        ></div>

        {/* Sidebar */}
        <div
          className={`fixed top-0 left-0 h-screen w-full bg-white z-55 shadow-xl
    transform transition-transform duration-300
    ${menuOpen ? "translate-x-0" : "-translate-x-full"}
    lg:hidden`}
        >

          {/* Header */}
          <div className="flex items-center p-5 border-b">

            <button
              onClick={() => setMenuOpen(false)}
              className="text-3xl"
            >
              ✕
            </button>
            <h2 className="text-xl font-bold mx-auto">Menu</h2>
          </div>

          {/* Menu */}
          <div className="flex flex-col p-5 gap-5 border ">

            {menu.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-lg flex justify-between border rounded-xl border-gray-300 p-3 items-center "
              >
                {item.name}<FaChevronRight />
              </Link>
            ))}

            <hr />

            {/* Language */}
            <button
              onClick={() => setOpen(!open)}
              className="flex justify-between items-center border rounded-lg px-3 h-11"
            >
              {language}
              ⌵
            </button>

            {open && (
              <div className="border rounded-lg overflow-hidden">

                <button
                  onClick={() => {
                    setLanguage("O'zbek");
                    setOpen(false);
                  }}
                  className="w-full h-11 flex justify-between items-center px-3"
                >
                  O'zbek
                  {language === "O'zbek" && "✓"}
                </button>

                <button
                  onClick={() => {
                    setLanguage("Русский");
                    setOpen(false);
                  }}
                  className="w-full h-11 flex justify-between items-center px-3"
                >
                  Русский
                  {language === "Русский" && "✓"}
                </button>

              </div>
            )}

          </div>

        </div>


      </div>
      <div className="sticky top-0 z-50 bg-white">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4 py-4">
          <p className="text-2xl font-bold lg:hidden text-center">
            <span className="text-red-600">MEDIA</span>
            <span className="text-blue-950">PARK</span>
          </p>

          <p className="text-[25px] font-bold hidden lg:block">
            <span className="text-red-600">MEDIA</span>
            <span className="text-blue-950">PARK</span>
          </p>

          {/* KATALOG */}
          <button
            onClick={() => setCatalogOpen(!catalogOpen)}
            className="hidden lg:inline-flex bg-red-600 w-25 h-12 rounded-xl text-white items-center font-bold text-[14px] pl-3"
          >
            <HiMenuAlt3 className="text-xl" />
            Katalog
          </button>

          {/* {catalogOpen && (
            <div
              className="absolute top-full left-0 w-full bg-white rounded-b-2xl shadow-xl border z-50"
            >
              <div className="p-8">
                <h2 className="text-2xl font-bold">
                  Kategoriyalar
                </h2>
              </div>
            </div>
          )} */}



          <div className="flex flex-col lg:grid lg:grid-cols-[1fr_auto] gap-4 w-full">
            <div className="relative w-full ">
              <input
                type="text"
                placeholder={text + "|"}
                className="w-full h-12 border border-gray-300 rounded-xl pr-14 pl-5"
              />

              <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-red-600 w-10 h-10 rounded-xl flex items-center justify-center">
                <IoIosSearch className="text-white text-xl" />
              </button>
            </div>

            {/* Desktop */}
            <div className="hidden lg:flex gap-5 items-center"> <p className=" text-center"><FiBox className=" ml-5 w-15 h-5" /> Buyurtma holati</p>
              <Link href="/compare" className="text-center relative    inline-block">
                <LuGitCompareArrows className="w-5 h-5 block mx-auto" />

                <span className="absolute -top-1 right-0 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {compare.length}
                </span>

                <div>Taqqoslash</div>
              </Link>

              <p className=" text-center"><SlBasket className=" w-15 h-5" />Savatcha</p>
              <Link href="/favorites" className="text-center relative    inline-block">
                <FaRegHeart className="w-5 h-5 block mx-auto" />

                <span className="absolute  -top-1 right-0 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {favorites.length}
                </span>

                <div>Sevimli</div>
              </Link>
              <p className=" text-center"><IoPersonOutline className=" w-15 h-5" />Kirish</p>
            </div>

            {/* Mobile */}
            <div className="fixed bottom-0 left-0 w-full bg-white border-t shadow-lg flex justify-around items-center h-16 lg:hidden z-50">

              <div className="flex flex-col items-center text-xs">
                <FiBox className="text-xl" />
                <span>Buyurtma</span>
              </div>

              <Link href="/compare" className="relative flex flex-col items-center text-xs">
                <LuGitCompareArrows className="text-xl" />

                {compare.length > 0 && (
                  <span className="absolute -top-1 right-2 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px]">
                    {compare.length}
                  </span>
                )}

                <span>Taqqoslash</span>
              </Link>

              <div className="flex flex-col items-center text-xs">
                <SlBasket className="text-xl" />
                <span>Savatcha</span>
              </div>

              <Link href="/favorites" className="relative flex flex-col items-center text-xs">
                <FaRegHeart className="text-xl" />

                {favorites.length > 0 && (
                  <span className="absolute -top-1 right-2 bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px]">
                    {favorites.length}
                  </span>
                )}

                <span>Sevimli</span>
              </Link>

              <div className="flex flex-col items-center text-xs">
                <IoPersonOutline className="text-xl" />
                <span>Kirish</span>
              </div>

            </div>

          </div>
        </div>
        {catalogOpen && (
          <div className="w-full bg-white border rounded-xl shadow-xl mt-2 p-6">
            <h2 className="text-2xl font-bold">Kategoriyalar</h2>

            {/* Kategoriyalar shu yerga */}
          </div>
        )}

        <Swiper
          breakpoints={{
            0: {
              slidesPerView: 2.5,
              spaceBetween: 10,
            },
            640: {
              slidesPerView: 4,
              spaceBetween: 15,
            },
            1024: {
              slidesPerView: 8,
              spaceBetween: 20,
            },
          }}
          spaceBetween={15}
          className=" text-[15px]  w-full  lg:mt-5  bg-white/90  "

        >
          <SwiperSlide className="!w-auto text">
            <p className="w-20 text-center  border rounded-xl mt-2 bg-[url('/photo.png')] bg-cover bg-left text-white font-bold "  >
              Aksiyalar
            </p>
          </SwiperSlide>

          <SwiperSlide className="!w-auto text">
            <p className="w-20 text-center  border rounded-xl  mt-2 ">
              Dyson
            </p>
          </SwiperSlide>

          {words.map((word) => (
            <SwiperSlide key={word.id} className="!w-auto text ">
              <p className="px-4 py-2  ">
                {word.name}
              </p>
            </SwiperSlide>
          ))}
        </Swiper>


      </div>
    </nav>





  );
};
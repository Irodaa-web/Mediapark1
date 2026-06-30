  "use client"
  import Navbar from "./components/Navbar.jsx"
  import Swiper from "./components/Swiper.jsx"
  import Mediapark from "./components/Mediapark.jsx"
  import Yangi from "./components/Yangi.jsx"
  import Televizor from "./components/Televizor.jsx"
  import Sovutish from "./components/Sovutish.jsx"
  import Xit from "./components/Xit.jsx"
  import Oshxona from "./components/Oshxona.jsx"
  import Tozalik from "./components/Tozalik.jsx"
  import Servis from "./components/Servis.jsx"
  import Maqola from "./components/Maqolalar.jsx"
  import Brend from "./components/Brend.jsx"
  import Mediapark2 from "./components/Mediapark2.jsx"
  import Code from "./components/Code.jsx"

  export default function Home() {



    return (
      <div className="w-full min-h-screen bg-white">
        <Swiper />
        {/* <Mediapark/> */}
        <Yangi/>
        <Televizor/>
        <Sovutish/>
        <Xit/>
        <Oshxona/>  
        <Tozalik/>
        <Servis/>
        <Maqola/>
        <Brend/>
        <Mediapark2/>
        {/* <Code/> */}
      </div>


    );
  }

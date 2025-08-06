import Image from "next/image"
import Link from "next/link"
import Socials from "./Socials"
const Header = () => {
  return <header className="absolute z-30 w-full flex items-center px-20 lg:px-36 lg:h-[90px]">
   <div className="container mx-auto">
    <div className="flex flex-col lg:flex-row justify-between items-center gap-y-6 py-8">
      {/*logo*/}
      <Link href={"/"}><div className="text-4xl font-extrabold flex flex-row items-center justify-center gap-1.5 text-white">Mansoor <span className="text-4xl font-thin text-white">Tariq</span></div></Link>
      {/*Socials*/}
      <Socials/>
    </div>
   </div>
    </header>;
};

export default Header;

import Image from "next/image";

const Avatar = () => {
  return <div className="hidden lg:flex lg:max-w-none">
    <Image src={"/avatar.png"} width={737} height={678} alt="" className="ml-60 mt-24"/>
  </div>;
};

export default Avatar;

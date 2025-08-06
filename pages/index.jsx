import Image from "next/image"
import {motion} from "framer-motion"
import ParticlesContainer from "../components/ParticlesContainer"
import ProjectsBtn from "../components/ProjectsBtn"
import Avatar from "../components/Avatar"

import {fadeIn} from "../variants"

const Home = () => {
  return <div className="bg-primary/60 h-full">
    {/*Text*/}
    <div className="pt-24 w-full h-full bg-gradient-to-r from-primary/10 via-black/30 to-black/10">
      <div className="text-center flex flex-col justify-center lg:pt-40 lg:text-left h-full container mx-auto">
        {/*Title*/}
        <motion.h1 
         variants={fadeIn('down',0.2)} initial="hidden" animate="show" exit="hidden"
        className="h1">
          Transforming Ideas <br/> Into <span className="text-accent">Digital Reality</span>
        </motion.h1>
        {/*subtitle*/}
        <motion.p
         variants={fadeIn('down',0.3)} initial="hidden" animate="show" exit="hidden"
        className="text-sm max-w-sm lg:max-w-xl mx-auto lg:mx-0 mb-10 md:mb-1 lg:mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec eleifend maximus mauris, a pharetra tellus ultrices non. Aliquam  porta aliquam eros.</motion.p>
        <div className="flex justify-center lg:hidden  pb-20 lg:pb-0 ">
          <ProjectsBtn/>
        </div>
        <motion.div
        variants={fadeIn('down',0.4)} initial="hidden" animate="show" exit="hidden"
        className="hidden lg:block lg:mb-32">
         <ProjectsBtn/>
        </motion.div>
      </div>
    </div>
    {/*Image*/}
    <div className="w-[1200px] h-full absolute right-0 bottom-0">
      {/*bg Image*/}
      <div className="bg-none lg:bg-explosion lg:bg-right lg:bg-no-repeat w-full h-full absolute mix-blend-color-dodge translate-z-0"></div>
      {/*Particles*/}
      <ParticlesContainer/>
      {/*Avatar Image*/}
      <motion.div
       variants={fadeIn('up',0.2)}
       transition={{duration:1, ease:'easeInOut'}}
       initial="hidden" animate="show" exit="hidden"
      className="w-full h-full max-w-[737px] max-h-[678px] absolute bottom-32 lg:bottom-0 lg:right-[8%]">
        <Avatar/>
      </motion.div>
    </div>
  </div>;
};

export default Home;

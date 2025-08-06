import ServiceSlider from "../../components/ServiceSlider"
import Bulb from "../../components/Bulb"
import Circles from "../../components/Circles"
import { fadeIn } from "../../variants"
import {motion} from "framer-motion"




const Services = () => {
  return <div className="h-full bg-primary/30 py-36 flex items-center">
    <Circles/>
    <div className="container mx-auto ">
      <div className="flex flex-col lg:flex-row gap-x-8">
        {/*text*/}
        <div className="text-center flex lg:w-[30vw] flex-col lg:text-left mb-4 lg:mb-0">
          <motion.h2
           variants={fadeIn("up", 0.3)} // Slide up with delay
           initial="hidden"
           animate="show"
           exit="hidden"
          className="h2 mt-10 lg:mt-8 ">My Services <span className="text-accent">.</span></motion.h2>
          <motion.p
          variants={fadeIn("down", 0.3)} // Slide up with delay
          initial="hidden"
          animate="show"
          exit="hidden"
          className="mb-4 max-w-[400px] mx-auto lg:mx-0">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</motion.p>
        </div>
        {/*slider*/}
        <motion.div
        variants={fadeIn("right", 0.3)} // Slide up with delay
        initial="hidden"
        animate="show"
        exit="hidden"
        className="w-full lg:max-w-[65%]">
          
        <ServiceSlider/>
        </motion.div>
        
      </div>
    </div>
    <Bulb/>
  </div>;
};

export default Services;

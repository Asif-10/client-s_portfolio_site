import TestimonialSlider from "../../components/TestimonialSlider"
import {fadeIn} from "../../variants"
import {motion} from "framer-motion"

const Testimonials = () => {
  return <div className="h-full bg-primary/30 py-32 text-center ">
    <div className="container mx-auto flex flex-col justify-center">
      {/*Title*/}
      <motion.h2 variants={fadeIn('up',0.2)} initial="hidden" animate="show" exit="hidden"  className="h2 mb-8 mt-5 lg:mt-0">What clients <span className="text-accent">say</span>
      </motion.h2>
      {/*Slider*/}
      <motion.div 
      variants={fadeIn('up',0.4)} initial="hidden" animate="show" exit="hidden" 
      className="z-20">
        <TestimonialSlider/>
      </motion.div>
    </div>
  </div>;
};

export default Testimonials;

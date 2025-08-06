import { useState } from "react";
import Avatar from "../../components/Avatar"
import Circles from "../../components/Circles"
import {motion} from "framer-motion"
import { fadeIn } from "../../variants";
import { twMerge } from "tailwind-merge";
import CountUp from "react-countup";
import {
  FaHtml5,
  FaCss3,
  FaJs,
  FaReact,
  FaWordpress,
  FaFigma,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiFramer,
  SiAdobexd,
  SiAdobephotoshop,
} from "react-icons/si";



const aboutData = [
  {
    title: 'skills',
    info: [
      {
        title: 'Web Development',
        icons: [
          <FaHtml5 />,
          <FaCss3 />,
          <FaJs />,
          <FaReact />,
          <SiNextdotjs />,
          <SiFramer />,
          <FaWordpress />,
        ],
      },
      {
        title: 'UI/UX Design',
        icons: [<FaFigma />, <SiAdobexd />, <SiAdobephotoshop />],
      },
    ],
  },
  {
    title: 'awards',
    info: [
      {
        title: 'Webby Awards - Honoree',
        stage: '2011 - 2012',
      },
      {
        title: 'Adobe Design Achievement Awards - Finalist',
        stage: '2009 - 2010',
      },
    ],
  },
  {
    title: 'experience',
    info: [
      {
        title: 'UX/UI Designer - XYZ Company',
        stage: '2012 - 2023',
      },
      {
        title: 'Web Developer - ABC Agency',
        stage: '2010 - 2012',
      },
      {
        title: 'Intern - DEF Corporation',
        stage: '2008 - 2010',
      },
    ],
  },
  {
    title: 'credentials',
    info: [
      {
        title: 'Web Development - ABC University, LA, CA',
        stage: '2011',
      },
      {
        title: 'Computer Science Diploma - AV Technical Institute',
        stage: '2009',
      },
      
    ],
  },
];



const About = () => {
  const [index , setIndex] = useState(0)
  return <div className="h-full bg-primary/30 py-32 text-center lg:text-left">
    <Circles/>
    {/*Avatar Image*/}
    <motion.div variants={fadeIn('right',0.2)} initial='hidden' animate='show' exit='hidden' className="hidden lg:flex absolute bottom-0 -left-[370px]">
      {/*<Avatar/>*/}
    </motion.div>
    <div className="container mx-auto h-full flex flex-col lg:flex-row gap-x-6    ">
      {/*Text*/}
      <div className="flex-1 flex flex-col justify-center">
       < motion.h2 
       variants={fadeIn('right',0.2)} initial='hidden' animate='show' exit='hidden'
       className="h2">Captivating <span className="text-accent">stories</span> birth magnificient designs.</motion.h2>
       <motion.p
       variants={fadeIn('right',0.4)} initial='hidden' animate='show' exit='hidden'
       className=" text-sm md:text-base lg:text-lg max-w-[500px] mx-auto lg:mx-0 mb-6 lg:mb-12 px-2 lg:px-0">18 years, I began freelancing as a developer. Since then I've done remote work for agencies, consulted for startups and collaborated on digital products for business and consumer use.</motion.p>
       {/*Counters*/}
       <motion.div
       variants={fadeIn('right',0.6)} initial='hidden' animate='show' exit='hidden'
       className="hidden lg:block md:max-w-xl lg:max-w-none mx-auto lg:mx-0 mb-8">
        <div className="flex flex-1 lg:gap-x-6">
          {/*Experience*/}
          <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
          <div className="text-2xl lg:text-4xl font-extrabold text-accent mb-2">
            <CountUp start={0} end={10} duration={5}/> + 
          </div>
          <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">Years of experience</div>
          </div>
          {/*clients*/}
          <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
          <div className="text-2xl lg:text-4xl font-extrabold text-accent mb-2">
            <CountUp start={0} end={250} duration={5}/> + 
          </div>
          <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">Satisfied Clients</div>
          </div>
           {/*Finished Projects*/}
           <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
          <div className="text-2xl lg:text-4xl font-extrabold text-accent mb-2">
            <CountUp start={0} end={650} duration={5}/> + 
          </div>
          <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">Finished Projects</div>
          </div>
          {/*Awards*/}
          <div className="relative flex-1">
          <div className="text-2xl lg:text-4xl font-extrabold text-accent mb-2">
            <CountUp start={0} end={8} duration={5}/> + 
          </div>
          <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">Winning Awards</div>
          </div>
        </div>
       </motion.div>
      </div>
      {/*Info*/}
      <motion.div 
      variants={fadeIn('left',0.4)} initial='hidden' animate='show' exit='hidden'
      className="flex flex-col w-full lg:max-w-[48%] h-[480px]">
        <div className="flex gap-x-4 lg:gap-x-8 mx-auto lg:mx-0 mb-4">
          {aboutData.map((item , itemIndex)=>{
            return(
              <div key={`${item.title}-${itemIndex}`} className={twMerge(
                "cursor-pointer pointer-events-all capitalize lg:text-lg          relative  z-10",
                index === itemIndex ? "text-accent font-bold" : "text-gray-500"
              )}
              onClick={() => {
                console.log(`Switching to index: ${itemIndex}`);
                setIndex(itemIndex);
              }}
              
              >
                {item.title}</div>
            )
          })}
        </div>
        <div className="py-2 lg:py-6 flex flex-col gap-y-2 lg:gap-y-4 items-center lg:items-start">
          {aboutData[index]?.info?.map((item,innerIndex)=>{
            return(
              <div className="flex-1 flex flex-col md:flex-row max-w-max gap-x-2 items-center text-white/60" key={`${item.title}-${innerIndex}`}>
                {/*Title*/}
                <div className="font-light mb-2 md:mb-0">{item.title}</div>
                <div className="hidden md:flex">-</div>
                <div>{item.stage}</div>
                <div className="flex gap-x-4">
                   {/*icons*/}
                {item.icons?.map((icon,itemIndex)=>{
                  return(
                    <div className="text-2xl text-white " key={itemIndex}>{icon}</div>
                  )
                })}
                </div>
              
              </div>
            )
          })}
        </div>
      </motion.div>
    </div>
  </div>;
};

export default About;

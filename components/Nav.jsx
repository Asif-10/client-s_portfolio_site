import Link from 'next/link'
import {useRouter} from "next/router"

import {
  HiHome,
  HiUser,
  HiViewColumns,
  HiRectangleGroup,
  HiChatBubbleBottomCenterText,
  HiEnvelope,
} from 'react-icons/hi2';


export const navData = [
  { name: 'home', path: '/', icon: <HiHome /> },
  { name: 'about', path: '/about', icon: <HiUser /> },
  { name: 'services', path: '/services', icon: <HiRectangleGroup /> },
  { name: 'work', path: '/work', icon: <HiViewColumns /> },
  {
    name: 'testimonials',
    path: '/testimonials',
    icon: <HiChatBubbleBottomCenterText />,
  },
  {
    name: 'contact',
    path: '/contact',
    icon: <HiEnvelope />,
  },
];

const Nav = () => {
  const router = useRouter()
  const pathname = router.pathname
  return <nav className=' flex flex-col items-center lg:justify-center gap-y-4 fixed h-max bottom-0 mt-auto lg:right-[2%] z-50 top-0 w-full lg:w-16 lg:max-w-md lg:h-screen'>
    <div className='flex w-full lg:flex-col items-center justify-between lg:justify-center gap-y-10 px-6 md:px-40 lg:px-0 h-[80px] lg:h-max py-8 bg-white/10 backdrop-blur-sm text-3xl lg:text-xl lg:rounded-full '>
      {navData.map((link , index)=>{
        return <Link href={link.path} key={index} className={`${link.path===pathname && 'text-accent'} relative flex items-center group hover:text-accent transition-all duration-300`}>
  
          <div className='absolute  pr-14 right-0 hidden lg:group-hover:flex'>
            <div className='bg-white relative text-primary items-center p-[6px] rounded-[3px] '>
            <div className='text-[12px] capitalize font-semibold'>
            {link.name}
          </div>
          <div className='border-solid border-l-white border-l-8 border-y-transparent border-y-[6px] border-r-0 absolute bottom-3 -right-2'></div>
            </div>
          </div>
          <div>
          {link.icon}
          </div>
        </Link>
      })}
    </div>
  </nav>;
};

export default Nav;

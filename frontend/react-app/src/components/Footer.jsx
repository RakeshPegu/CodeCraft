import { Link, NavLink, useLocation, useNavigate } from "react-router";
import {ArrowRight} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useContext } from "react";
import { ContactFormContext } from "@/context/cardContextProvider";
function Footer() {
  const footerLinks = [
     "Home", "About", "Portfolio", 'Contact'

  ]
  const {handleFormState} = useContext(ContactFormContext)

  return (
    <footer className="md:min-h-screen pt-20 bg-linear-to-tl from-gray-500/20 via-gray-400/60 to-transparent flex flex-col items-center py-10 gap-10" >
      <div className="flex flex-col items-center gap-6">
        <h2 className="text-6xl md:text-8xl text-center">
          Let's Make <span className="font-corthia">It Happen</span>
        </h2>
        <p className="text-2xl w-[90%]  sm:w-2xl ">
          Always Open to new Opportunities, collaborations, and creative challenges.
          Let's work together to bring your ideas to life
        </p>
        <Button onClick={handleFormState} className={'rounded-[30px] text-white bg-black mt-6'}>
          <ArrowRight/>
           Get In Touch

        </Button>
      </div>
      <div className="flex flex-col w-full md:flex-row items-center  gap-4 justify-between mx-10 ">
          <ul className="flex flex-row gap-2 sm:gap-6  w-full  justify-center md:gap-10">
            {footerLinks.map((links, index)=>(
              <li key={index} className="text-lg">
                {links}
              </li>
            ))}
          </ul>
          <span className="text-center w-full ">&copy;2026 Rakesh Pegu. All rights reserved</span>
      </div>
      
      <h3 className="w-full text-center text-6xl sm:text-8xl md:text-[10em] font-bold font-serif"> RAKESH <span className="font-dancing">PEGU</span> </h3>

    </footer>
  );
}

export default Footer;
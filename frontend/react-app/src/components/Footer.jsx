import { Link, NavLink, useLocation, useNavigate } from "react-router";
import {ArrowRight} from 'lucide-react'
import { Button } from '@/components/ui/button'
function Footer() {
  const footerLinks = [
     "Home", "About", "Portfolio", 'Contact'

  ]

  return (
    <footer className="md:min-h-screen bg-linear-to-tl md:pt-20 from-gray-500/20 via-gray-400/60 to-transparent flex flex-col gap-10" >
      <div className="flex flex-col items-center gap-6">
        <h2 className="text-8xl">
          Let's Make <span className="font-corthia">It Happen</span>
        </h2>
        <p className="text-2xl  w-2xl ">
          Always Open to new Opportunities, collaborations, and creative challenges.
          Let's work together to bring your ideas to life
        </p>
        <Button className={'rounded-[30px] text-white bg-black mt-6'}>
          <ArrowRight/>
           Get In Touch

        </Button>
      </div>
      <div className="flex justify-between mx-10 ">
          <ul className="flex flex-row gap-6">
            {footerLinks.map((links, index)=>(
              <li key={index} className="text-lg">
                {links}
              </li>
            ))}
          </ul>
          <span>&copy;2026 Rakesh Pegu. All rights reserved</span>
      </div>
      
      <h3 className="w-full text-center md:text-[10em] font-bold font-serif"> RAKESH <span className="font-dancing">PEGU</span> </h3>

    </footer>
  );
}

export default Footer;
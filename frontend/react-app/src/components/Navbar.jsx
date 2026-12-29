import ContactForm from "@/subComponent/ContactForm";
import MenuCard from "@/subComponent/menu";
import SendEmail from "@/subComponent/sendEmail";
import {  useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { ArrowRight, Menu, User} from "lucide-react";
import { Button } from "./ui/button";

function Navbar() {
  const [menuState, setMenuState] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
   const handleAbout = () => {  
      if(location.pathname === '/'){
        const about = document.getElementById('about')?.scrollIntoView({behavior:'smooth'})
        return;
      }
      navigate('/')
      const timer = setTimeout(() => {
        document.getElementById('about')?.scrollIntoView({behavior:'smooth'})
        
      }, 500);
      return ()=> clearTimeout(timer)
    
  };

  const handleProject = () => {
     if(location.pathname === '/'){
       document.getElementById('project')?.scrollIntoView({behavior:"smooth"})
     }
     navigate('/')
     const timer = setTimeout(()=>{
       document.getElementById('project')?.scrollIntoView({behavior:"smooth"})

     }, 500)
     return ()=>clearTimeout(timer)
     
  };

  const handleSkill = () => {
    if(location.pathname === '/'){
      document.getElementById('skill')?.scrollIntoView({behavior:"smooth"})
    }
    navigate('/')
    const timer = setTimeout(() => {
      document.getElementById('skill')?.scrollIntoView({behavior:"smooth"})
      
    }, 500);
    return ()=>clearTimeout(timer)
  };

  const handleContactClick = () => {
    setShowContactForm((prev) => !prev);
    setShowEmailForm(false)
  };
  const handleEmailFormState = ()=>{
    setShowEmailForm((prev)=>!prev)
    setShowContactForm(false)
  }

  return (
    <>
      <nav
        className="
          fixed top-3  
          z-40     
          w-[99%]
          flex 
          items-center 
          justify-between
          rounded-2xl
          px-5
          lg:px-9
          

        

        "
      >
        {/* Logo */}
        <Link to="/">
          <h1
            className="
              text-3xl
              font-bold
              cursor-pointer
              text-gray-500
              bg-clip-text
              
            "
          >
            Rakesh <span className="text-black text-4xl">.</span>
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden sm:flex items-center gap-2 lg:gap-4  font-semibold ">
          <button
            onClick={handleAbout}
            className="
              rounded-xl
              px-4 py-2
              transition-all
              duration-300
              hover:bg-white/10
              hover:text-white
              cursor-pointer
            "
          >
            About
          </button>

          <button
            onClick={handleProject}
            className="
              rounded-xl
              px-4 py-2
              transition-all
              duration-300
              hover:bg-white/10
              hover:text-white
              cursor-pointer
            "
          >
            Portfolio
          </button>

          <button
            onClick={handleSkill}
            className="
              rounded-xl
              px-4 py-2
              transition-all
              duration-300
              hover:bg-white/10
              hover:text-white
              cursor-pointer
            "
          >
            Skills
          </button>

   
        </div>
        <div className="hidden md:flex">
          <Button className={'rounded-[30px] bg-black text-white'}>
            <ArrowRight/>
            Get In Touch
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="sm:hidden relative">
          <button
            onClick={() => setMenuState((prev) => !prev)}
            className="
              rounded-xl
              bg-white/10
              p-2
              text-white
            "
          >
            <span className="material-symbols-outlined                
             ">
              <Menu/>
            </span>
          </button>

          {menuState && (
            <div className="absolute left-20">
              <MenuCard showState={setMenuState} handleContactForm={handleContactClick}/>
            </div>
          )}
        </div>
      </nav>
      {/*Contact menu */}
      <ContactForm
          formState={showContactForm}
          changeState={handleContactClick}
          changeEmailFormState = {handleEmailFormState}
        />
          
      {/* Email Form */}
      <SendEmail
        emailFormState={showEmailForm}
        changeEmailFormState={handleEmailFormState}
        
      
        
      />
    </>
  );
}

export default Navbar;
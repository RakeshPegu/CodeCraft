
import { Button } from "@/components/ui/button";
import { ContactFormContext } from "@/context/cardContextProvider";
import {ArrowRight} from 'lucide-react'
import { useContext } from "react";
function HeroSection() {
  const {handleFormState} = useContext(ContactFormContext)
  return (
    <section  className=" relative max-h-screen h-screen flex pt-100 mt-8   flex-col items-center bg-linear-to-t from-black/90 md:from-black/90  md:via-black/20 to-transparent ">
    <div className=" z-10 flex flex-col gap-4 absolute top-16 md:top-6  text-black items-center">
      <h1 className= "text-[3em] sm:text-8xl   text-nowrap md:text-[8em] lg:text-[12em] font-bold ">RAKESH <span className="font-dancing">PEGU</span></h1>
  
    </div>
    <div className="z-10 absolute  top-0  sm:-top-6 md:top-0 w-full sm:h-full flex flex-col justify-center items-center h-[80%]">
      <img src="./rakesh.png" alt="rakesh" className="object-cover h-full   " />
      
    </div>    
    <div className="z-10 w-full h-full  text-white  font-semibold absolute  justify-around items-center md:items-baseline flex flex-col top-0 ">

      <div className=" absolute bottom-26 flex md:-left-14 lg:-left-10 flex-col gap-10 items-center ">
        <div className="w-[90%] flex flex-col items-center ">
        <h2 className=" font-bold text-lg text-center" >
          A  FullStack Developer and a Freelancer
        </h2>
        <p className="w-[70%] text-center ">passionate about building scalable and beautifull websites and software</p>
        </div>
        
        <Button onClick={handleFormState} className='bg-white w-[90%] md:w-60 rounded-2xl py-4 flex gap-4 items-center  text-black' >
         
          Get in Touch
           <ArrowRight/>
        </Button>
      </div>
    </div>  

    </section>

  );
}

export default HeroSection;

import AboutSkeleton from "@/components/About/AboutSkeleton";
import HeroSection from "@/components/Hero/Hero";
import HeroSectionSkeleton from "@/components/Hero/HeroSkeleton";
import PortfolioSkeleton from "@/components/Portfolio/PortfolioSkeleton";
import SkillsSkeleton from "@/components/Skill/SkillSkeleton";
import LazyLoaderSection from "@/utils/LazyLoader";
import { lazy, } from "react";
const About = lazy(()=> import("@/components/About/About"))
const Introduction = lazy(()=> import("@/components/Hero/Hero"))
const Portfolio = lazy(()=>import("@/components/Portfolio/Portfolio"))
const Skill = lazy(()=>import("@/components/Skill/Skills"))
function Home(){
       return(
        <>
        <HeroSection/>        
        <About/>
        <Portfolio/>
        <Skill/>
        </>

    )
    
}
export default Home;
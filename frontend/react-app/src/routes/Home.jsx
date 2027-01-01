import { lazy, Suspense, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroSection from "@/components/Hero/Hero";
import AboutSkeleton from "@/components/About/AboutSkeleton";
import PortfolioSkeleton from "@/components/Portfolio/PortfolioSkeleton";
import SkillsSkeleton from "@/components/Skill/SkillSkeleton";
import MinSkill from "@/components/MinSkill/MinSkill";

const About = lazy(() => import("@/components/About/About"));
const Portfolio = lazy(() => import("@/components/Portfolio/Portfolio"));
const Skill = lazy(() => import("@/components/Skill/Skills"));

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Home() {
  const stageRef = useRef(null);

  useGSAP(
    () => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top top",
            end: () => (window.innerWidth < 768 ? "+=2000" : "+=2500"),
            pin: true,
            scrub:1,
            anticipatePin: 1,
            refreshPriority: 1, 
          },
        })
        .from(".about-panel", { xPercent: -100 })
        .from('.skill-panel', {xPercent:100})
    },
    { scope: stageRef }
  );

  return (
  <main>
    <div>
      <div ref={stageRef} className="relative h-screen  overflow-hidden">
        <HeroSection />

        <div className="about-panel absolute  inset-0 z-10 bg-white">
          <MinSkill/>
        </div>
      </div>
    </div>
      <Suspense fallback={<AboutSkeleton />}>
        <About />
      </Suspense>
      <Suspense fallback={<PortfolioSkeleton />}>
      <Portfolio />
    </Suspense> 
    <Suspense fallback={<SkillsSkeleton />}>
      <Skill />
    </Suspense>
  </main>
);
}

export default Home;
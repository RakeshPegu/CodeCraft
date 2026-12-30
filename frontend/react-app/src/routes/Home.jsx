import { lazy, Suspense, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeroSection from "@/components/Hero/Hero";
import AboutSkeleton from "@/components/About/AboutSkeleton";
import PortfolioSkeleton from "@/components/Portfolio/PortfolioSkeleton";
import SkillsSkeleton from "@/components/Skill/SkillSkeleton";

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
            end: "+=7000",
            pin: true,
            scrub: true,
            anticipatePin: 1,
            refreshPriority: 1, // measure this pin before the ones below it
          },
        })
        .from(".about-panel", { xPercent: -100 })
        .from(".project-panel", { yPercent: -100 })
        .from('.skill-panel', {xPercent:100})
    },
    { scope: stageRef }
  );

  return (
    <main>
      {/* One screen tall: hero underneath, the other panels slide over it */}
      <div ref={stageRef} className="relative h-screen overflow-hidden">
        <HeroSection />

        <div className="about-panel absolute inset-0 z-10 bg-white">
          <Suspense fallback={<AboutSkeleton />}>
            <About />
          </Suspense>
        </div>

        <div className="project-panel  absolute inset-0  z-20 bg-white">
          <Suspense fallback={<PortfolioSkeleton />}>
            <Portfolio />
          </Suspense>
        </div>
      </div>

      <Suspense className="skill-panel" fallback={<SkillsSkeleton />}>
        <Skill />
      </Suspense>
    </main>
  );
}

export default Home;
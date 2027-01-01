import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectCard from "../card/ProjectCard/ProjectCard";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const projects = [
  {
    id: "zion-panel",
    name: "Zion&Zenth",
    imgUrl: "/zion.png",
    live: "https://real-estate-ten-tau-88.vercel.app/",
    description: "A website for a real estate company where they can showcase their properties, receive enquiries and handle those enquiries in a dashboard",
    githubProjectRef: "https://github.com/RakeshPegu/ServiceWebsite",
  },
  {
    id: "serene-panel",
    name: "Serene Smile",
    imgUrl: "/serene.png",
    live: "https://dental-clinic-website-zeta-opal.vercel.app/",
    description: "A web application built for a dental clinic where users can book an appointment or contact the clinic through this site.",
    githubProjectRef: "https://github.com/RakeshPegu/Tradi-Vibe",
  },
  {
    id: "rent-panel",
    name: "rentLogis",
    imgUrl: "/rentlogis.png",
    live: "https://rent-logis.vercel.app/",
    description: "A web application built for equipment rental businesses where they can list their available equipment and handle listings and enquiries",
    githubProjectRef: "https://github.com/RakeshPegu/Tradi-Vibe",
  },
  {
    id: "innovhub-panel",
    name: "Innovhubs",
    imgUrl: "/innovhub.png",
    live: "https://www.innovhubs.com/",
    description: "A web application built for an agency that offers software services to businesses",
    githubProjectRef: "https://github.com/RakeshPegu/Tradi-Vibe",
  },
];

function Portfolio() {
  const stageRef = useRef(null);

// useGSAP(
//   () => {
//     const tl = gsap.timeline({
//       scrollTrigger: {
//         trigger: stageRef.current,
//         start: "top top",
//         end: "+=3000",
//         pin: true,
//         scrub: 2,
//         invalidateOnRefresh: true,
//       },
//     });

//     tl.from("#serene-panel", { x: () => -window.innerWidth, ease: "none" })
//       .from("#rent-panel", { y: () => -window.innerHeight, ease: "none" })
//       .from("#innovhub-panel", { x: () => window.innerWidth, ease: "none" });
//   },
//   { scope: stageRef }
// );

  

return (
<section
  id="project"
  className="relative py-24 md:py-32 overflow-hidden md:flex flex-col gap-10"
>
  <div className="flex flex-col items-center px-4 gap-6 ">
        <h2 className="text-2xl text-gray-500 font-corthia">/ Portfolio</h2>
        <h3 className="text-4xl md:text-6xl text-center font-serif">
          Featured <span className="text-gray-500">works</span>
        </h3>
  </div>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 px-6 md:px-12">

    {/* Left column */}
    <div className="flex flex-col gap-20  ">
      {projects
        .filter((_, index) => index % 2 === 0)
        .map((project) => (
          <ProjectCard
            key={project.id}
            name={project.name}
            href={project.live}
            src={project.imgUrl}
            description={project.description}
            githubProjectRef={project.githubProjectRef}
          />
        ))}
    </div>

    {/* Right column */}
    <div className="flex flex-col gap-20 md:pt-40 ">
      {projects
        .filter((_, index) => index % 2 !== 0)
        .map((project) => (
          <ProjectCard
            key={project.id}
            name={project.name}
            href={project.live}
            src={project.imgUrl}
            description={project.description}
            githubProjectRef={project.githubProjectRef}
          />
        ))}
    </div>

  </div>
</section>
);

}

export default Portfolio;
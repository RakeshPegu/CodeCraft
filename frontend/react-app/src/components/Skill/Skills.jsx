import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SkillCard from "../card/SkillCard/SkillCard";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CDN = "https://res.cloudinary.com/rakeshcloud/image/upload";

const skills = [
  { name: "Express.js", img: `${CDN}/v1751859400/express_llojex.svg`, alt: "express logo" },
  { name: "Node.js", img: `${CDN}/v1751859203/node-js-svgrepo-com_sey10o.svg`, alt: "node logo" },
  { name: "MongoDB", img: `${CDN}/v1751857488/mongodb-svgrepo-com_kmy8nt.svg`, alt: "mongodb logo" },
  { name: "TypeScript", img: `${CDN}/v1751857699/typescript-svgrepo-com_ulrz4l.svg`, alt: "typescript logo" },
  { name: "MySQL", img: `${CDN}/v1751857517/mysql-svgrepo-com_evafyj.svg`, alt: "mysql logo" },
  { name: "Prisma", img: `${CDN}/v1751859562/prisma_vepqzy.svg`, alt: "prisma logo" },
  { name: "Docker", img: `${CDN}/v1751857554/docker-svgrepo-com_b4tedh.svg`, alt: "docker logo" },
  { name: "Redis", img: `${CDN}/v1751857648/redis-svgrepo-com_tfnnd1.svg`, alt: "redis logo" },
  { name: "React", img: `${CDN}/v1751857647/react-javascript-js-framework-facebook-svgrepo-com_y54gyi.svg`, alt: "react logo" },
  { name: "JavaScript", img: `${CDN}/v1751857935/js-svgrepo-com_vo4ziq.svg`, alt: "javascript logo" },
  { name: "Tailwind CSS", img: `${CDN}/v1751857749/tailwindcss-icon-svgrepo-com_pt8mhg.svg`, alt: "tailwind logo" },
  { name: "Socket.IO", img: `${CDN}/v1751859397/socketdotio_meyjex.svg`, alt: "socket io logo" },
  { name: "GitHub", img: `${CDN}/v1751859392/github_ov0tmx.svg`, alt: "github logo" },
  { name: "Postman", img: `${CDN}/v1751857731/postman-icon-svgrepo-com_d6uoiv.svg`, alt: "postman logo" },
  { name: "Razorpay", img: `${CDN}/v1751857842/razorpay-icon_alnqap.svg`, alt: "razorpay logo" },
];

const Skills = () => {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  useGSAP(
    () => {
      // Entrance: from bottom-right towards top-left
      gsap.from(".skill-card", {
        x: () => window.innerWidth,
        y: 400,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: viewportRef.current,
          start: "top 85%",
          once: true,
        },
      });

      const mm = gsap.matchMedia();

      // Horizontal scroll on md and up only
      mm.add("(min-width: 768px)", () => {
        const distance = () =>
          Math.max(0, trackRef.current.scrollWidth - viewportRef.current.offsetWidth);

        gsap.to(trackRef.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => "+=" + distance(),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="skill"
      className="overflow-hidden pt-20 bg-linear-to-br from-transparent via-gray-500/70  to-gray-300 py-10 md:flex md:min-h-screen md:flex-col md:justify-between md:gap-20  md:py-20"
    >
      <div className="flex flex-col items-center px-4 text-center gap-6">
        <h2 className="text-2xl text-gray-400 font-corthia">/Skills & Technologies</h2>
        <h3 className="font-serif text-3xl md:text-6xl">Always Learning <span className="font-corthia text-gray-700">Always Building</span> </h3>
      </div>

      {/* Viewport: hides the overflow */}
      <div ref={viewportRef} className="mt-10 w-full ">
        {/* Track: this is what moves */}
        <div
          ref={trackRef}
          className="grid   grid-cols-1 gap-10 px-4 sm:gap-4 md:flex md:w-max md:gap-6 md:pl-30 lg:gap-8"
        >
          {skills.map((skill, index) => (
            <div key={skill.name} className="skill-card md:w-76 md:shrink-0">
              <SkillCard
                img={skill.img}
                name={skill.name}
                number={String(index + 1).padStart(2, "0")}
                alt={skill.alt}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
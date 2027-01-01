
import { Button } from "../../ui/button";
import { ChevronRight } from "lucide-react";

function ProjectCard({
  name,
  id,
  description,
  src,
  href,
  githubProjectRef,
}) {
  return (
    <div className="flex flex-col justify-center gap-4 items-center h-full">

      <div className="w-full h-[220px] sm:h-[320px] lg:h-[400px] flex   overflow-hidden bg-gray-400 ">

        <div
          className="w-[90%] h-[90%] ml-10 lg:ml-20  transition-transform duration-500  scale-106 hover:scale-120 overflow-hidden px-2  "
          style={{
            transform: "perspective(1000px) rotateX(30deg) rotateZ(-20deg) rotateY(10deg)",
          }}
        >
          <img
            src={src}
            alt={name}
            className="w-full h-full  md:h-[90%]  lg:h-[90%] md:object-fill  lg:object-contain border p-2 rounded-xl border-white/55 shadow-2xl "
          />
        </div>

      </div>
      <div className="pl-2 flex flex-col gap-4">
        <h2 className="text-xl font-serif">{name}</h2>

        <p className="font-serif">{description}</p>

        <a
          href={href}
          className="flex gap-2 items-center hover:underline  underline-offset-1"

        >
          <span>View project</span>
          <ChevronRight size={18} />
        </a>
      </div>

    </div>
  );
}

export default ProjectCard;

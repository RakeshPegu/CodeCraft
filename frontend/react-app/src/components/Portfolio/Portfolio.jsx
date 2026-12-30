
import { useAuthStore } from '@/stores/auth.store';
import ProjectCard from '../card/ProjectCard/ProjectCard';

function Portfolio() {

  const projects = [
    {
      name:'Zion&Zenth',
      imgUrl:'./zion.png',
      live:'https://real-estate-ten-tau-88.vercel.app/',
      description:"A webite for a real estate company where they can showcase their properties and receive enquiry and handle those enquires in a dashboard",
      githubProjectRef:'https://github.com/RakeshPegu/ServiceWebsite'
    },
    {
      name:'Serene Smile',
      imgUrl:'./serene.png',
      live:'https://dental-clinic-website-zeta-opal.vercel.app/',
      description:"A web application built for a dental clinic where user can book appointment or contact the clinic through this site.",
      githubProjectRef:'https://github.com/RakeshPegu/Tradi-Vibe'
    },
    {
      name:"rentLogis",
      imgUrl:'./rentlogis.png',
      live:"https://rent-logis.vercel.app/",
      description:"A web application built for an equipment rental businesses where they can list their available equipments and also handle those equipment listing and enquiry",
      githubProjectRef:"https://github.com/RakeshPegu/Tradi-Vibe"
    },
    {
      name:"Innovhubs",
      imgUrl:'./innovhub.png',
      live:"https://www.innovhubs.com/",
      description:"A web application built for an agency that offers software services to businesses",
      githubProjectRef:"https://github.com/RakeshPegu/Tradi-Vibe"

    },

  ]
  return (
    <section
      id="project"
      className='min-h-screen  flex flex-col gap-4  justify-center bg-linear-to-br pt-10 md:pt-20 md:my-10 from-gray-500/40 md:gap-20   to-transparent'       
    >
      <div className='flex flex-col items-center gap-6 md:gap-2'>
        <h2 className='text-2xl text-gray-500 font-corthia'> /Best Projects</h2>
        <h3 className='text-6xl font-serif  text-center'> Seleted Works</h3>
      </div>

      <div>

        
        {/* Projects Grid */}
        <div
          className="
            grid
            grid-cols-1        
            lg:grid-cols-[repeat(auto-fit,minmax(320px,1fr))]
            gap-6 sm:gap-8
            px-4
          ">
            
          {projects.map((project, index)=>(
            <div key={index} className=' flex justify-center sm:justify-normal '>
              <ProjectCard name={project.name} href={project.live} src={project.imgUrl} description={project.description} githubProjectRef={project.githubProjectRef}/>
            </div>

          ))}

        </div>
      </div>
    </section>
  );
}

export default Portfolio;
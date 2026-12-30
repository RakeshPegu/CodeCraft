import { FaLinkedin } from "react-icons/fa";
import { SiFiverr } from "react-icons/si";

function About() {
  return (
    <section id="about" className="md:min-h-screen w-full bg-linear-to-bl pt-20  md:pt-30 from-transparent via-gray-300 to-transparent flex flex-col gap-10 py-10 md:py-20">
      <div className="flex flex-col items-center px-4 gap-6">
        <h2 className="text-2xl text-gray-500 font-corthia">/Who Am I</h2>
        <h3 className="text-4xl md:text-6xl text-center font-serif">
          Pushing Boundaries <span className="text-gray-500">Since 2025</span>
        </h3>
      </div>

      
      <div className="flex flex-col md:flex-row w-full ">
          <div className="hidden md:flex md:w-1/2 flex-col items-center gap-8">
          <img
            src="./rakesh.png"
            alt="Rakesh Pegu"
            className="bg-black rounded-2xl object-cover w-96 h-100 -rotate-2"
          />
   
        </div>

        <div className="w-full md:w-1/2 px-4 flex flex-col gap-10 justify-between">
          <p className="text-xl">
            I'm a full-stack developer passionate about crafting beautiful,
            intuitive digital experiences and building robust applications that
            scale. From designing engaging user interfaces to engineering
            reliable backend systems, I enjoy turning ideas into well-crafted,
            production-ready applications using modern web technologies.
          </p>
          <div className="flex justify-between md:justify-around w-full">
            <div className="flex gap-4 ml-2">
              <a href="https://www.linkedin.com/in/rakeshpegu/">
                <FaLinkedin size="26px" />
              </a>
              
              
              </div>
            <div>
              <p className="font-semibold">Rakesh Pegu</p>
              <span className="text-gray-600">Web Developer</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
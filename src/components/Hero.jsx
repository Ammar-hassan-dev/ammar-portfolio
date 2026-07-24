import resume from "../assets/resume/Ammar_Hassan_CV.pdf";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import {
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaArrowDown,
  FaEye,
} from "react-icons/fa";

import profile from "../assets/images/profile.jpeg";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-20"
    >
      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <p className="text-cyan-400 font-semibold text-lg mb-3">
            👋 Welcome To My Portfolio
          </p>

          <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight">
            Hi, I'm
            <br />
            <span className="text-cyan-400">
              Ammar Hassan
            </span>
          </h1>

          <div className="mt-6 text-2xl lg:text-3xl font-semibold h-12">
            <TypeAnimation
              sequence={[
                "Computer Science Student",
                2000,
                "AI Developer",
                2000,
                "Flutter Developer",
                2000,
                "Python Developer",
                2000,
                "Machine Learning Enthusiast",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="text-gray-400 mt-8 text-lg leading-8 max-w-xl">
            Passionate Computer Science student building modern AI,
            Flutter and Backend applications. I enjoy solving real-world
            problems through Artificial Intelligence and Mobile Development.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href="#projects"
              className="bg-cyan-500 hover:bg-cyan-600 transition px-8 py-4 rounded-xl font-semibold"
            >
              🚀 View Projects
            </a>

            <a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-cyan-400 text-cyan-300 hover:bg-cyan-500 hover:text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition duration-300"
            >
             <FaEye />
               View Resume
            </a>

            <a
              href={resume}
              download="Ammar_Hassan_Resume.pdf"
              className="border border-cyan-500 hover:bg-cyan-500 transition px-8 py-4 rounded-xl font-semibold flex items-center gap-2"
            >
              <FaDownload />
              Download Resume
            </a>

          </div>

          <div className="flex gap-5 mt-10 text-3xl">

            <a
              href="https://github.com/Ammar-hassan-dev"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="hover:text-cyan-400 transition" />
            </a>

            <a
              href="https://www.linkedin.com/in/ammar-hassan-cs"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="hover:text-cyan-400 transition" />
            </a>

          </div>

        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="relative">

            <div className="absolute -inset-5 bg-cyan-500 rounded-full blur-3xl opacity-20"></div>

            <img
              src={profile}
              alt="Ammar Hassan"
              className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full border-4 border-cyan-500 object-cover shadow-2xl"
            />

          </div>
        </motion.div>

      </div>

      {/* Scroll Down */}
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a href="#about">
          <FaArrowDown className="text-3xl text-cyan-400" />
        </a>
      </motion.div>

    </section>
  );
}

export default Hero;
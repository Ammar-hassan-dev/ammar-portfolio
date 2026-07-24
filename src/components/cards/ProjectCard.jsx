import { motion } from "framer-motion";
import { FaGithub, FaCode } from "react-icons/fa";

const ProjectCard = ({ project }) => {
  const Icon = project.icon;

  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="bg-slate-900 border border-slate-700 hover:border-cyan-400 rounded-3xl p-8 transition-all duration-300 shadow-xl hover:shadow-cyan-500/20"
    >
      {/* Project Icon */}

      <div className="flex justify-center mb-8">
        <div className="w-28 h-28 rounded-full bg-slate-800 flex items-center justify-center border-2 border-slate-700 hover:border-cyan-400 transition">

          <Icon
            className={`text-6xl ${project.iconColor}`}
          />

        </div>
      </div>

      {/* Title */}

      <h3 className="text-3xl font-bold text-center mb-4">
        {project.title}
      </h3>

      {/* Description */}

      <p className="text-gray-400 text-center leading-7 mb-8">
        {project.description}
      </p>

      {/* Technologies */}

      <div className="flex flex-wrap justify-center gap-2 mb-8">

        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 px-3 py-1 rounded-full text-sm"
          >
            {tech}
          </span>
        ))}

      </div>

      {/* Buttons */}

      <div className="flex flex-wrap justify-center gap-3">

        {project.frontend && (
          <a
            href={project.frontend}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 px-5 py-3 rounded-xl text-white transition"
          >
            <FaGithub />

            Frontend
          </a>
        )}

        {project.backend && (
          <a
            href={project.backend}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 px-5 py-3 rounded-xl text-white transition"
          >
            <FaGithub />

            Backend
          </a>
        )}

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 px-5 py-3 rounded-xl text-white transition"
          >
            <FaGithub />

            GitHub
          </a>
        )}

        {project.liveDemo &&
          project.liveDemo !== "#" && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-cyan-500 text-cyan-300 hover:bg-cyan-500 hover:text-white px-5 py-3 rounded-xl transition"
            >
              <FaCode />

              Live Demo
            </a>
          )}

      </div>
    </motion.div>
  );
};

export default ProjectCard;
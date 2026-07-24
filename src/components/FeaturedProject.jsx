import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { projects } from "../data/portfolio";

function FeaturedProject() {
  const project = projects.find((p) => p.featured);

  if (!project) return null;

  const Icon = project.icon;

  return (
    <section
      id="featured-project"
      className="py-28 px-6 max-w-7xl mx-auto"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-bold text-center mb-20"
      >
        Featured <span className="text-cyan-400">Project</span>
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-slate-900 border border-slate-700 hover:border-cyan-400 rounded-3xl p-12 shadow-2xl transition-all duration-300"
      >
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left Side */}

          <div className="flex justify-center">

            <div className="w-72 h-72 rounded-full bg-slate-800 border-4 border-cyan-500 flex items-center justify-center shadow-[0_0_60px_rgba(34,211,238,0.25)]">

              <Icon className={`text-9xl ${project.iconColor}`} />

            </div>

          </div>

          {/* Right Side */}

          <div>

            <h3 className="text-5xl font-bold mb-6">
              {project.title}
            </h3>

            <p className="text-gray-300 leading-8 text-lg mb-8">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 px-4 py-2 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">

              {project.frontend && (
                <a
                  href={project.frontend}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl flex items-center gap-2 transition"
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
                  className="bg-indigo-500 hover:bg-indigo-600 px-6 py-3 rounded-xl flex items-center gap-2 transition"
                >
                  <FaGithub />
                  Backend
                </a>
              )}

            </div>

          </div>

        </div>
      </motion.div>
    </section>
  );
}

export default FeaturedProject;
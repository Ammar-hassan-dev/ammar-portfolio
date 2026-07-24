import { motion } from "framer-motion";
import { projects } from "../../data/portfolio";
import ProjectCard from "../cards/ProjectCard";

function Projects() {
  return (
    <section
      id="projects"
      className="py-28 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold text-center"
        >
          My <span className="text-cyan-400">Projects</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center text-gray-400 mt-6 text-lg max-w-3xl mx-auto"
        >
          A collection of Artificial Intelligence, Flutter, Python and Web
          Development projects showcasing my technical skills and
          problem-solving abilities.
        </motion.p>

        {/* Projects Grid */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-16">

          {projects
            .filter((project) => !project.featured)
            .map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
              />
            ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;
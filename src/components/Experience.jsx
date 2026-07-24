import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

const experiences = [
  {
    company: "DecodeLab",
    role: "Software Development Intern",
    duration: "Present",
    description:
      "Working on real-world software development projects while improving frontend, backend, and problem-solving skills.",
  },
  {
    company: "Oasis Infobyte",
    role: "Software Development Intern",
    duration: "Present",
    description:
      "Developing practical software projects and gaining experience with modern development technologies.",
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="py-24 px-6 max-w-6xl mx-auto"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .7 }}
        className="text-5xl font-bold text-center mb-16"
      >
        Work <span className="text-cyan-400">Experience</span>
      </motion.h2>

      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            className="bg-slate-900 border border-slate-700 rounded-3xl p-8"
          >
            <div className="flex items-center gap-4 mb-4">
              <FaBriefcase className="text-cyan-400 text-2xl" />

              <div>
                <h3 className="text-2xl font-bold">
                  {exp.role}
                </h3>

                <p className="text-cyan-400">
                  {exp.company}
                </p>
              </div>
            </div>

            <p className="text-gray-400 mb-4">
              {exp.duration}
            </p>

            <p className="text-gray-300 leading-7">
              {exp.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
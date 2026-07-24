import { motion } from "framer-motion";
import {
  FaPython,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
} from "react-icons/fa";

import {
  SiFlutter,
  SiFastapi,
  SiPostgresql,
} from "react-icons/si";

const skills = [
  { name: "Python", icon: <FaPython />, level: 90 },
  { name: "Flutter", icon: <SiFlutter />, level: 85 },
  { name: "React", icon: <FaReact />, level: 80 },
  { name: "FastAPI", icon: <SiFastapi />, level: 75 },
  { name: "PostgreSQL", icon: <SiPostgresql />, level: 75 },
  { name: "Git", icon: <FaGitAlt />, level: 85 },
  { name: "GitHub", icon: <FaGithub />, level: 90 },
  { name: "HTML", icon: <FaHtml5 />, level: 90 },
  { name: "CSS", icon: <FaCss3Alt />, level: 85 },
  { name: "JavaScript", icon: <FaJsSquare />, level: 80 },
];

function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-bold text-center mb-16"
      >
        My <span className="text-cyan-400">Skills</span>
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-8">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            className="bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-lg"
          >
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3 text-xl">
                <span className="text-cyan-400 text-2xl">
                  {skill.icon}
                </span>

                <span>{skill.name}</span>
              </div>

              <span className="text-cyan-400 font-semibold">
                {skill.level}%
              </span>
            </div>

            <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1 }}
                className="h-full bg-cyan-400 rounded-full"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
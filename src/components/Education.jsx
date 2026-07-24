import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

function Education() {
  return (
    <section
      id="education"
      className="py-24 px-6 max-w-6xl mx-auto"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .7 }}
        className="text-5xl font-bold text-center mb-16"
      >
        My <span className="text-cyan-400">Education</span>
      </motion.h2>

      <div className="bg-slate-900 border border-slate-700 rounded-3xl p-8">
        <div className="flex items-center gap-4 mb-5">
          <FaGraduationCap className="text-cyan-400 text-3xl" />

          <div>
            <h3 className="text-2xl font-bold">
              BS Computer Science
            </h3>

            <p className="text-cyan-400">
              University of Mianwali
            </p>
          </div>
        </div>

        <p className="text-gray-400">
          2023 - Present
        </p>

        <p className="mt-4 text-lg">
          CGPA: <span className="text-cyan-400 font-bold">3.25</span>
        </p>
      </div>
    </section>
  );
}

export default Education;
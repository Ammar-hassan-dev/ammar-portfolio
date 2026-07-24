import { motion } from "framer-motion";
import { FaGraduationCap, FaBrain, FaLaptopCode } from "react-icons/fa";

function About() {
  const cards = [
    {
      icon: <FaGraduationCap size={35} />,
      title: "Education",
      desc: "BS Computer Science Student with a strong interest in Software Engineering and Artificial Intelligence.",
    },
    {
      icon: <FaBrain size={35} />,
      title: "Artificial Intelligence",
      desc: "Building AI-powered applications using Python, Machine Learning and Computer Vision.",
    },
    {
      icon: <FaLaptopCode size={35} />,
      title: "Development",
      desc: "Creating responsive web applications and cross-platform mobile apps with modern technologies.",
    },
  ];

  return (
    <section
      id="about"
      className="py-28 px-6 max-w-7xl mx-auto"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .7 }}
        className="text-5xl font-bold text-center mb-6"
      >
        About <span className="text-cyan-400">Me</span>
      </motion.h2>

      <p className="text-center text-gray-400 max-w-3xl mx-auto text-lg leading-8 mb-16">
        I'm Ammar Hassan, a Computer Science student passionate about
        Artificial Intelligence, Flutter, Python and Full Stack Development.
        I enjoy transforming ideas into real-world applications that solve
        practical problems.
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            whileHover={{
              scale: 1.05,
            }}
            className="bg-slate-900/70 backdrop-blur-xl border border-slate-700 rounded-3xl p-8"
          >
            <div className="text-cyan-400 mb-5">
              {card.icon}
            </div>

            <h3 className="text-2xl font-bold mb-4">
              {card.title}
            </h3>

            <p className="text-gray-400 leading-7">
              {card.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default About;
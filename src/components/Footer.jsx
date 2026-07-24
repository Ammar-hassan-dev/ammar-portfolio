import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="flex flex-col items-center gap-5">

          <h2 className="text-2xl font-bold text-cyan-400">
            Ammar Hassan
          </h2>

          <p className="text-gray-400 text-center max-w-xl">
            Computer Science Student passionate about AI, Flutter,
            Machine Learning and Full Stack Development.
          </p>

          <div className="flex gap-6 text-2xl">

            <a
              href="https://github.com/Ammar-hassan-dev"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/ammar-hassan-cs"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://www.facebook.com/share/1EnTcvsPdy/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaFacebook />
            </a>

            <a
              href="https://www.instagram.com/ammar_._hassan_/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaInstagram />
            </a>

          </div>

          <p className="text-gray-500 text-sm mt-5">
            © 2026 Ammar Hassan. Built with React & Tailwind CSS.
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
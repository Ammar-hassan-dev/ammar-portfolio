import {
  FaRecycle,
  FaRobot,
  FaSeedling,
  FaHeartbeat,
  FaMicrophone,
  FaBrain,
  FaEye,
} from "react-icons/fa";

export const personalInfo = {
  name: "Ammar Hassan",

  title: "Computer Science Student",

  university: "University of Mianwali",

  cgpa: "3.25",

  description:
    "Computer Science student passionate about Artificial Intelligence, Flutter Development and Full Stack Development.",

  social: {
    github: "https://github.com/Ammar-hassan-dev",

    linkedin: "https://www.linkedin.com/in/ammar-hassan-cs",

    facebook: "https://www.facebook.com/share/1EnTcvsPdy/",

    instagram: "https://www.instagram.com/ammar_._hassan_/",
  },
};

export const internships = [
  {
    company: "DecodeLab",

    role: "AI Intern",

    duration: "Present",
  },

  {
    company: "Oasis Infobyte",

    role: "Python Development Intern",

    duration: "Present",
  },
];

export const projects = [
  {
    title: "Clean City AI",

    featured: true,

    icon: FaRecycle,

    iconColor: "text-cyan-400",

    description:
      "AI-powered smart waste management system developed using Flutter, Python, FastAPI and PostgreSQL for garbage detection and complaint management.",

    technologies: [
      "Flutter",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Google Maps",
      "Computer Vision",
    ],

    frontend:
      "https://github.com/Ammar-hassan-dev/cleancity-flutter",

    backend:
      "https://github.com/Ammar-hassan-dev/cleancity_backend",

    liveDemo: "#",
  },

  {
  title: "Tech Stack Recommender",

  featured: false,

  icon: FaBrain,

  iconColor: "text-yellow-400",

  description:
    "AI-powered web application that recommends suitable technology stacks based on user skills using TF-IDF and Cosine Similarity algorithms.",

  technologies: [
    "Python",
    "Flask",
    "HTML",
    "CSS",
    "JavaScript",
    "Scikit-learn",
    "TF-IDF",
    "Cosine Similarity",
  ],

  github:
    "https://github.com/Ammar-hassan-dev/decodelabs-project3-recommender",
}, 
{
  title: "Image Text Recognition (OCR)",

  featured: false,

  icon: FaEye,

  iconColor: "text-sky-400",

  description:
    "AI-powered Optical Character Recognition (OCR) web application that extracts text from images using OpenCV and Tesseract with confidence-based validation.",

  technologies: [
    "Python",
    "Flask",
    "OpenCV",
    "Tesseract OCR",
    "HTML",
    "CSS",
    "JavaScript",
  ],

  github:
    "https://github.com/Ammar-hassan-dev/decodelabs-project4-image-text-recognition",
},

  {
    title: "AI Chatbot",

    featured: false,

    icon: FaRobot,

    iconColor: "text-purple-400",

    description:
      "Intelligent chatbot developed in Python capable of responding to user queries using conversational logic.",

    technologies: [
      "Python",
      "NLP",
    ],

    github:
      "https://github.com/Ammar-hassan-dev/decodelabs-project1-chatbot",
  },

  {
    title: "Iris Species Classifier",

    featured: false,

    icon: FaSeedling,

    iconColor: "text-green-400",

    description:
      "Machine learning web application developed using HTML, CSS, JavaScript and Flask for Iris flower classification.",

    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Python",
      "Flask",
    ],

    github:
      "https://github.com/Ammar-hassan-dev/decodelabs-project2-classifier",
  },

  {
    title: "Voice Assistant",

    featured: false,

    icon: FaMicrophone,

    iconColor: "text-orange-400",

    description:
      "Desktop voice assistant built with Python using speech recognition and text-to-speech functionality.",

    technologies: [
      "Python",
      "Speech Recognition",
      "pyttsx3",
    ],

    github:
      "https://github.com/Ammar-hassan-dev/OIBSIP",
  },

  {
    title: "BMI Calculator",

    featured: false,

    icon: FaHeartbeat,

    iconColor: "text-red-400",

    description:
      "Desktop BMI calculator developed in Python with a simple graphical interface for health assessment.",

    technologies: [
      "Python",
      "Tkinter",
    ],

    github:
      "https://github.com/Ammar-hassan-dev/OIBSIP",
  },
];

/*
export const certificates = [
  {
    company: "DecodeLab",
    title: "AI Internship",
    status: "In Progress",
    certificate: "#",
  },

  {
    company: "Oasis Infobyte",
    title: "Python Development Internship",
    status: "Completed",
    certificate: "#",
  },
];
*/
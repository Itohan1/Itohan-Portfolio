import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const projects = [
  {
    title: "UltimateBliss.ng",
    description:
      "A modern beauty e-commerce platform built with React, Typescript",
    link: "https://ultimateblissng.vercel.app/",
    github: "https://github.com/Itohan1/ultimatebliss_ng",
  },
  {
    title: "Mechans",
    description:
      "A React native project meant to bridge the gap between local mechans and car owners, you can catch the backend here",
    github: "https://github.com/Itohan1/Mechans/blob/main/mechanics/",
  },
];

export default function LandingPage() {
  return (
    <div className="bg-linear-to-b from-white via-[#f3f4f6] to-[#0f0f0f] text-[#0f0f0f] min-h-screen font-sans">
      <header className="flex justify-between items-center p-6 bg-white/90 backdrop-blur-sm shadow-md sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-purple-600">Itohan Momodu</h1>
        <nav className="space-x-6 text-gray-700 font-medium">
          <a href="#about" className="hover:text-green-600">
            About
          </a>
          <a href="#projects" className="hover:text-green-600">
            Projects
          </a>
          <a href="#contact" className="hover:text-green-600">
            Contact
          </a>
        </nav>
      </header>

      <section className="flex flex-col justify-center items-center text-center py-20 px-4 bg-linear-to-b from-purple-100 to-white">
        <motion.h2
          className="text-5xl font-extrabold text-purple-700 mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Junior Full Stack Developer
        </motion.h2>
        <p className="max-w-xl text-gray-600 mb-8">
          I build scalable, interactive web apps with React, Node.js, Python,
          Typescript and MongoDB, Mysql.
        </p>
        <div className="space-x-4">
          <a
            href="#projects"
            className="bg-green-500 text-white font-semibold px-6 py-2 rounded-full hover:bg-green-400 transition"
          >
            View Projects
          </a>
          <a
            href="/MOMODU ITOHAN CV.pdf"
            className="border border-purple-600 text-purple-600 px-6 py-2 rounded-full hover:bg-purple-600 hover:text-white transition"
          >
            Download CV
          </a>
        </div>
      </section>

      <section
        id="about"
        className="py-16 px-6 md:px-16 bg-white text-gray-700"
      >
        <h3 className="text-3xl font-semibold text-green-600 mb-6">About Me</h3>
        <p className="max-w-3xl leading-relaxed text-gray-600">
          I'm Itohan Momodu, a passionate Junior Full Stack Developer focused on
          building efficient, user-friendly, and modern web experiences. My
          stack includes React, React Native, Node.js, MongoDB, MySql and AWS. I
          love learning and turning ideas into impactful digital products.
        </p>
      </section>

      <section id="projects" className="py-16 px-6 md:px-16 bg-[#f8fafc]">
        <h3 className="text-3xl font-semibold text-green-600 mb-8">Projects</h3>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p) => (
            <motion.div
              key={p.title}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl border border-gray-100"
              whileHover={{ scale: 1.05 }}
            >
              <h4 className="text-2xl font-bold text-purple-700 mb-2">
                {p.title}
              </h4>
              <p className="text-gray-600 mb-4">{p.description}</p>
              <div className="space-x-4">
                {p.link && (
                  <a href={p.link} className="text-green-600 hover:underline">
                    Live Demo
                  </a>
                )}
                {p.github && (
                  <a
                    href={p.github}
                    className="text-purple-600 hover:underline"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="py-16 px-6 md:px-16 text-center bg-white"
      >
        <h3 className="text-3xl font-semibold text-green-600 mb-6">
          Get in Touch
        </h3>
        <p className="text-gray-600 mb-8">
          Interested in collaborating or just want to say hello? Let’s connect!
        </p>
        <div className="flex justify-center gap-6 text-2xl text-gray-700">
          <a
            href="mailto:momoduitohan5@gmail.com"
            className="hover:text-green-600"
          >
            <FaEnvelope />
          </a>
          <a href="https://github.com/Itohan1" className="hover:text-green-600">
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/itohan-momodu-48b52723a?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            className="hover:text-green-600"
          >
            <FaLinkedin />
          </a>
        </div>
      </section>

      <footer className="bg-[#0f0f0f] text-gray-400 py-6 text-center text-sm">
        © 2025 Itohan Momodu — Built with React & Tailwind CSS
      </footer>
    </div>
  );
}

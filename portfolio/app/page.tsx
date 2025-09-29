"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Navigation */}
      <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold">Rem Johnson Cabreros</h1>
          <ul className="flex space-x-8 text-gray-700 font-medium">
            <li>
              <a href="#about" className="hover:text-gray-900 transition">
                About Me
              </a>
            </li>
            <li>
              <a href="#skills" className="hover:text-gray-900 transition">
                Skills
              </a>
            </li>
            <li>
              <a href="#projects" className="hover:text-gray-900 transition">
                Projects
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-gray-900 transition">
                Contact Me
              </a>
            </li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center h-screen text-center bg-gradient-to-b from-gray-50 to-white px-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl font-extrabold mb-4 tracking-tight"
        >
          Rem Johnson Cabreros
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-2xl text-gray-600 max-w-2xl leading-relaxed"
        >
          Social Media Marketing • Graphic Design • Digital Marketing
        </motion.p>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-6 text-gray-900">About Me</h2>
        <p className="text-lg text-gray-700 leading-relaxed">
          I craft impactful digital experiences that merge creativity with
          strategy. With expertise in social media marketing, graphic design,
          and digital marketing, I create meaningful connections between brands
          and their audiences.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-gray-50 px-6">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
          Skills
        </h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div className="p-8 bg-white shadow-lg rounded-2xl hover:shadow-xl transition text-center">
            <h3 className="text-2xl font-semibold mb-3">
              Social Media Marketing
            </h3>
            <p className="text-gray-600 text-base leading-relaxed">
              Building strategies that grow audiences and boost engagement
              across platforms.
            </p>
          </div>
          <div className="p-8 bg-white shadow-lg rounded-2xl hover:shadow-xl transition text-center">
            <h3 className="text-2xl font-semibold mb-3">Graphic Design</h3>
            <p className="text-gray-600 text-base leading-relaxed">
              Creating visuals that communicate ideas and strengthen brand
              identity.
            </p>
          </div>
          <div className="p-8 bg-white shadow-lg rounded-2xl hover:shadow-xl transition text-center">
            <h3 className="text-2xl font-semibold mb-3">Digital Marketing</h3>
            <p className="text-gray-600 text-base leading-relaxed">
              Designing campaigns that drive traffic, conversions, and
              measurable results.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-gray-900 text-center">
          Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-10">
          <div className="p-6 bg-white shadow-md rounded-xl hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold mb-3">Project Title 1</h3>
            <p className="text-gray-600 text-base">
              Short description of your project goes here. Highlight the skills
              and results achieved.
            </p>
          </div>
          <div className="p-6 bg-white shadow-md rounded-xl hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold mb-3">Project Title 2</h3>
            <p className="text-gray-600 text-base">
              Short description of another project. Showcase creativity,
              problem-solving, and outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold mb-8 text-gray-900">Contact Me</h2>
        <p className="text-lg text-gray-700 mb-10">
          Let's collaborate! Reach out if you'd like to work together or just
          connect.
        </p>
        <form className="grid gap-6">
          <input
            type="text"
            placeholder="Your Name"
            className="border border-gray-300 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="border border-gray-300 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900"
          />
          <textarea
            placeholder="Your Message"
            rows={5}
            className="border border-gray-300 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900"
          />
          <button
            type="submit"
            className="bg-gray-900 text-white py-4 rounded-xl font-medium hover:bg-gray-700 transition"
          >
            Send Message
          </button>
        </form>
      </section>
    </main>
  );
}

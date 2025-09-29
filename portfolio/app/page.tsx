"use client";

import { motion } from "framer-motion";
import {
  User,
  Star,
  Folder,
  Mail,
  Share2,
  Image,
  TrendingUp,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Navigation */}
      <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold">Rem Johnson Cabreros</h1>
          <ul className="flex space-x-8 text-gray-700 font-medium">
            <li>
              <a
                href="#about"
                className="flex items-center gap-2 hover:text-gray-900 transition"
              >
                <User size={18} /> About Me
              </a>
            </li>
            <li>
              <a
                href="#skills"
                className="flex items-center gap-2 hover:text-gray-900 transition"
              >
                <Star size={18} /> Skills
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="flex items-center gap-2 hover:text-gray-900 transition"
              >
                <Folder size={18} /> Projects
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="flex items-center gap-2 hover:text-gray-900 transition"
              >
                <Mail size={18} /> Contact Me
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
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-6 text-gray-900 flex items-center gap-2"
        >
          <User size={28} /> About Me
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-lg text-gray-700 leading-relaxed"
        >
          I craft impactful digital experiences that merge creativity with
          strategy. With expertise in social media marketing, graphic design,
          and digital marketing, I create meaningful connections between brands
          and their audiences.
        </motion.p>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-gray-50 px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-16 text-gray-900 flex justify-center gap-2"
        >
          <Star size={28} /> Skills
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="p-8 bg-white shadow-lg rounded-2xl hover:shadow-xl transition text-center"
          >
            <Share2 className="mx-auto mb-4 text-gray-900" size={36} />
            <h3 className="text-2xl font-semibold mb-3">
              Social Media Marketing
            </h3>
            <p className="text-gray-600 text-base leading-relaxed">
              Building strategies that grow audiences and boost engagement
              across platforms.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="p-8 bg-white shadow-lg rounded-2xl hover:shadow-xl transition text-center"
          >
            <Image className="mx-auto mb-4 text-gray-900" size={36} />
            <h3 className="text-2xl font-semibold mb-3">Graphic Design</h3>
            <p className="text-gray-600 text-base leading-relaxed">
              Creating visuals that communicate ideas and strengthen brand
              identity.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1 }}
            className="p-8 bg-white shadow-lg rounded-2xl hover:shadow-xl transition text-center"
          >
            <TrendingUp className="mx-auto mb-4 text-gray-900" size={36} />
            <h3 className="text-2xl font-semibold mb-3">Digital Marketing</h3>
            <p className="text-gray-600 text-base leading-relaxed">
              Designing campaigns that drive traffic, conversions, and
              measurable results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-12 text-gray-900 text-center flex justify-center gap-2"
        >
          <Folder size={28} /> Projects
        </motion.h2>
        <div className="grid md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="p-6 bg-white shadow-md rounded-xl hover:shadow-lg transition"
          >
            <h3 className="text-2xl font-semibold mb-3">Project Title 1</h3>
            <p className="text-gray-600 text-base">
              Short description of your project goes here. Highlight the skills
              and results achieved.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="p-6 bg-white shadow-md rounded-xl hover:shadow-lg transition"
          >
            <h3 className="text-2xl font-semibold mb-3">Project Title 2</h3>
            <p className="text-gray-600 text-base">
              Short description of another project. Showcase creativity,
              problem-solving, and outcomes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-8 text-gray-900 flex items-center gap-2"
        >
          <Mail size={28} /> Contact Me
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-lg text-gray-700 mb-10"
        >
          Let's collaborate! Reach out if you'd like to work together or just
          connect.
        </motion.p>
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="grid gap-6"
        >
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
        </motion.form>
      </section>
    </main>
  );
}

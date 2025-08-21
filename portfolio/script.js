import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Portfolio() {
  return (
    <div className="relative min-h-screen bg-gradient-to-r from-black via-gray-900 to-black text-white font-mono">
      {/* Background PCB Pattern */}
      <div className="absolute inset-0 opacity-20 bg-[url('https://i.ibb.co/ZdZSvLs/pcb-pattern.png')] bg-cover bg-fixed"></div>

      {/* Main Container */}
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <h1 className="text-5xl font-bold neon-text mb-4">Adhithya B</h1>
          <p className="text-xl text-green-400">Electronics & Communication Engineer</p>
        </motion.div>

        {/* About Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="mt-12 bg-black/50 rounded-2xl p-6 shadow-lg"
        >
          <h2 className="text-3xl font-bold text-cyan-400 mb-4">About Me</h2>
          <p className="text-gray-300 leading-relaxed">
            Passionate ECE student with strong skills in electronics, IoT, embedded systems, and communication networks. 
            Interested in developing innovative solutions like smart devices, IoT-based systems, and automation tools.
          </p>
        </motion.div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="mt-12 bg-black/50 rounded-2xl p-6 shadow-lg"
        >
          <h2 className="text-3xl font-bold text-pink-400 mb-4">Skills</h2>
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-3 text-gray-200">
            <li>🔌 Digital Electronics</li>
            <li>⚡ Microcontrollers (Arduino, ESP32)</li>
            <li>🌐 IoT & LoRaWAN</li>
            <li>📡 Communication Systems</li>
            <li>🖥️ C, Python, Embedded C</li>
            <li>⚙️ PCB Design & Circuits</li>
          </ul>
        </motion.div>

        {/* Projects Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-12 bg-black/50 rounded-2xl p-6 shadow-lg"
        >
          <h2 className="text-3xl font-bold text-yellow-400 mb-4">Projects</h2>
          <ul className="list-disc pl-6 text-gray-200 space-y-2">
            <li>🚀 HerbLung – Smart Patch for Pollution-Triggered Breathing Relief</li>
            <li>🌊 River Cleaning Vehicle with IoT & Machine Learning</li>
            <li>🌴 CocoClimb+ – Smart Coconut Harvest & Tree Protection System</li>
          </ul>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mt-12 text-center"
        >
          <h2 className="text-3xl font-bold text-green-400 mb-4">Contact Me</h2>
          <div className="flex justify-center space-x-6">
            <a href="mailto:adhithya@example.com" className="hover:text-red-400 text-2xl"><FaEnvelope /></a>
            <a href="https://github.com/" className="hover:text-gray-400 text-2xl"><FaGithub /></a>
            <a href="https://linkedin.com/" className="hover:text-blue-400 text-2xl"><FaLinkedin /></a>
          </div>
        </motion.div>
      </div>

      {/* Neon Glow Style */}
      <style>{`
        .neon-text {
          color: #0ff;
          text-shadow:
            0 0 5px #0ff,
            0 0 10px #0ff,
            0 0 20px #0ff,
            0 0 40px #0ff;
        }
      `}</style>
    </div>
  );
}

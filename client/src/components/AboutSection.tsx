"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, GraduationCap, Check } from "lucide-react";
import { PERSONAL_INFO, EDUCATION } from "@/utils/constants";

export default function AboutSection() {
  const stats = [
    { label: "Projects Completed", value: "20+" },
    { label: "Technologies", value: "12+" },
    { label: "Certifications", value: "5+" },
  ];

  return (
    <section
      id="about"
      className={`py-20 transition-all duration-300`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2
            className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white transition-all duration-300`}
          >
            About{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <p className={`text-lg md:text-xl max-w-3xl mx-auto text-gray-600`}>
            Get to know more about my journey, education, and passion for
            technology
          </p>

        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={`p-8 rounded-2xl border backdrop-blur-sm transition-all duration-300`}
            >
              <h3 className="text-xl font-bold mb-4 text-gray-700 dark:text-white transition-all duration-300">{PERSONAL_INFO.title}</h3>
              <p className="text-lg leading-relaxed mb-6 text-gray-700 dark:text-white transition-all duration-300">
                I'm a final-year Computer Science student at Lovely Professional
                University with a strong passion for web development. My
                curiosity about how websites work led me into the world of
                coding, and over the past three years, I've gained solid
                experience in the MERN stack (MongoDB, Express.js, React.js,
                Node.js), building several full-stack applications.
              </p>
              <p className="text-lg leading-relaxed text-gray-700 dark:text-white transition-all duration-300">
                I enjoy creating user-friendly interfaces, scalable backend
                systems, and contributing to open-source projects. Beyond coding,
                I stay curious about new tech and keep learning to stay ahead.
              </p>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.2 }}
                  viewport={{ once: true }}
                  className={`p-6 text-center rounded-xl border bg-gray-50/50 dark:bg-transparent dark:text-white border-gray-200/50 text-gray-900 transition-all duration-300`}
                >
                  <div className="text-2xl font-bold text-primary transition-all duration-300">{stat.value}</div>
                  <div className="text-[10px] sm:text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Current Focus */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={`p-8 rounded-2xl border bg-gray-50/50 dark:bg-transparent border-gray-200/50 text-gray-900 dark:text-white transition-all duration-300`}
            >
              <h3 className="text-xl font-bold mb-4">Current Focus</h3>
              <ul className="space-y-3 ">
                {["Full-Stack MERN Development", "Next.js & Modern Web Apps", "Open Source Contributions"].map(
                  (item, i) => (
                    <li key={i} className="flex items-center gap-2 ">
                      <Check className="h-5 w-5 text-green-500" />
                      {item}
                    </li>
                  )
                )}
              </ul>
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={`p-8 rounded-2xl border bg-gray-50/50 border-gray-200/50 dark:bg-transparent text-gray-900 dark:text-white transition-all duration-300`}
            >
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                Education
              </h3>
              <div className="space-y-2">
                <p className="font-semibold">{EDUCATION.degree}</p>
                <p>{EDUCATION.major}</p>
                <p className="text-sm">{EDUCATION.university}</p>
                <p className="text-sm text-muted-foreground">{EDUCATION.duration}</p>
                <p className="text-sm font-medium">CGPA: {EDUCATION.cgpa}</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

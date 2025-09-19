"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Code, Server, Database, Laptop, Award, TrendingUp, Menu, X } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Array<{ name: string; level: number; experience?: string }>;
  color: string;
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    icon: <Code className="h-5 w-5 sm:h-6 sm:w-6" />,
    color: "blue",
    skills: [
      { name: "React.js", level: 90, experience: "3+ years" },
      { name: "JavaScript", level: 85, experience: "3+ years" },
      { name: "HTML/CSS/Tailwind CSS", level: 95, experience: "4+ years" },
      { name: "Next.js", level: 85, experience: "2+ years" },
    ],
  },
  {
    title: "Backend",
    icon: <Server className="h-5 w-5 sm:h-6 sm:w-6" />,
    color: "purple",
    skills: [
      { name: "Node.js", level: 80, experience: "2+ years" },
      { name: "Express.js", level: 82, experience: "2+ years" },
      { name: "Django", level: 75, experience: "2+ months" },
      { name: "REST APIs", level: 85, experience: "3+ years" },
    ],
  },
  {
    title: "Database & Tools",
    icon: <Database className="h-5 w-5 sm:h-6 sm:w-6" />,
    color: "green",
    skills: [
      { name: "MongoDB", level: 85, experience: "2+ years" },
      { name: "MySQL", level: 78, experience: "3+ years" },
      { name: "Git", level: 90, experience: "4+ years" },
      { name: "Docker", level: 70, experience: "1+ years" },
    ],
  },
];

const programmingLanguages = [
  { name: "JavaScript", level: 90, trend: "up", category: "Web" },
  { name: "Python", level: 80, trend: "up", category: "Backend" },
  { name: "Java", level: 85, trend: "stable", category: "Enterprise" },
  { name: "C/C++", level: 85, trend: "stable", category: "Systems" },
  { name: "TypeScript", level: 82, trend: "up", category: "Web" },
];

const getColorClasses = (color: string, variant: 'light' | 'medium' | 'dark' | 'gradient') => {
  const colorMap = {
    blue: {
      light: 'bg-blue-50 border-blue-200',
      medium: 'bg-blue-500/20 border-blue-500/30',
      dark: 'bg-blue-500',
      gradient: 'from-blue-500 to-blue-600'
    },
    purple: {
      light: 'bg-purple-50 border-purple-200',
      medium: 'bg-purple-500/20 border-purple-500/30',
      dark: 'bg-purple-500',
      gradient: 'from-purple-500 to-purple-600'
    },
    green: {
      light: 'bg-green-50 border-green-200',
      medium: 'bg-green-500/20 border-green-500/30',
      dark: 'bg-green-500',
      gradient: 'from-green-500 to-green-600'
    }
  };
  return colorMap[color]?.[variant] || colorMap.blue[variant];
};

export default function SkillsSection() {
  const [isDark, setIsDark] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Detect OS dark mode
    const darkModeQuery = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDark(darkModeQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => setIsDark(e.matches);
    darkModeQuery.addEventListener('change', handleChange);

    // IntersectionObserver for animating progress bars
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), 200);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById("skills");
    if (section) observer.observe(section);

    return () => {
      darkModeQuery.removeEventListener('change', handleChange);
      observer.disconnect();
    };
  }, []);

  const filteredLanguages = activeFilter === 'all'
    ? programmingLanguages
    : programmingLanguages.filter(lang => lang.category.toLowerCase() === activeFilter);

  const filterOptions = ['all', 'web', 'backend', 'systems', 'enterprise'];

  return (
    <section
      id="skills"
      className={`py-8 sm:py-12 md:py-16 lg:py-20 min-h-screen transition-all duration-700 g-gradient-to-br from-gray-50 via-white to-gray-100`}
    >
      {/* Container with responsive padding */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">

          {/* Header - Responsive typography and spacing */}
          <motion.div
            className="text-center mb-8 sm:mb-12 lg:mb-16"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center justify-center p-2 bg-blue-500/10 rounded-full mb-4">
              <Award className={`h-6 w-6 sm:h-8 sm:w-8 text-primary`} />
            </div>
            <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-4 leading-tight text-slate-900 dark:text-white transition-all duration-300`}>
              Technical <span className='text-primary'>Skills</span>
            </h2>
            <p className={`text-sm sm:text-base lg:text-lg max-w-xl lg:max-w-2xl mx-auto px-4 text-gray-600`}>
              A comprehensive overview of my technical expertise and proficiency levels
            </p>
          </motion.div>

          {/* Skills Grid - Responsive breakpoints */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-8 sm:mb-12 lg:mb-16 transition-all duration-300">
            {skillCategories.map((category, idx) => (
              <motion.div
                key={idx}
                className={`group p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl backdrop-blur-sm border-2 
                  transition-all duration-300 hover:scale-105 hover:shadow-2xl`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.12, duration: 0.6 }}
                viewport={{ once: true }}
              >
                {/* Category Header */}
                <div className="flex items-center mb-4 sm:mb-6 lg:mb-8">
                  <div className={`p-2 sm:p-3 lg:p-4 rounded-xl sm:rounded-2xl mr-3 sm:mr-4 
                    transition-all duration-300 group-hover:scale-110`}>
                    <div className="">
                      {category.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className={`text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white transition-all duration-300`}>
                      {category.title}
                    </h3>
                    <p className="text-gray-500">
                      {category.skills.length} technologies
                    </p>
                  </div>
                </div>

                {/* Skills List - Responsive spacing */}
                <div className="space-y-3 sm:space-y-4 lg:space-y-6">
                  {category.skills.map((skill, sIdx) => (
                    <motion.div
                      key={sIdx}
                      className="group/skill"
                      onMouseEnter={() => setHoveredSkill(skill.name)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.12 + sIdx * 0.05 }}
                      viewport={{ once: true }}
                    >
                      <div className="flex justify-between items-center mb-2 sm:mb-3">
                        <div className="flex-1 min-w-0">
                          <span className="font-medium text-sm sm:text-base truncate block transition-all duration-300">
                            {skill.name}
                          </span>
                          {skill.experience && (
                            <span className={`text-xs text-slate-600`}>
                              {skill.experience}
                            </span>
                          )}
                        </div>
                        <span className={`font-bold text-sm sm:text-base lg:text-lg ml-2 `}>
                          {skill.level}%
                        </span>
                      </div>

                      <div className={`relative w-full h-2 sm:h-3 rounded-full overflow-hidden`}
                        role="progressbar"
                        aria-valuenow={skill.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${skill.name} proficiency: ${skill.level}%`}
                      >
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${getColorClasses(category.color, 'gradient')} 
                            transition-all duration-1500 ease-out relative overflow-hidden ${hoveredSkill === skill.name ? 'shadow-lg' : ''
                            }`}
                          style={{
                            width: isVisible ? `${skill.level}%` : "0%",
                            transitionDelay: `${idx * 200 + sIdx * 100}ms`
                          }}
                        >
                          <div className="absolute inset-0 bg-white/20 animate-pulse" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Programming Languages Section */}
          <motion.div
            className={`relative overflow-hidden rounded-2xl sm:rounded-3xl border-2 transition-all duration-500 bg-white/70 border-gray-200/50 backdrop-blur-sm dark:bg-transparent`}
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="p-4 sm:p-6 lg:p-8">

              {/* Languages Header with Filter */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 space-y-4 sm:space-y-0">
                <div className="flex items-center">
                  <div className={`p-2 sm:p-3 lg:p-4 rounded-xl sm:rounded-2xl mr-3 sm:mr-4`}>
                    <Laptop className={`h-5 w-5 sm:h-6 sm:w-6 `} />
                  </div>
                  <div>
                    <h3 className={`text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white transition-all duration-300`}>
                      Programming Languages
                    </h3>
                    <p className={`text-xs sm:text-sm text-gray-600`}>
                      Core programming competencies
                    </p>
                  </div>
                </div>

                {/* Mobile Filter Toggle */}
                <div className="sm:hidden w-full">
                  <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg border`}
                  >
                    <span className="capitalize">{activeFilter} Languages</span>
                    {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                  </button>

                  {isMobileMenuOpen && (
                    <div className={`mt-2 rounded-lg border overflow-hidden`}>
                      {filterOptions.map((filter) => (
                        <button
                          key={filter}
                          onClick={() => {
                            setActiveFilter(filter);
                            setIsMobileMenuOpen(false);
                          }}
                          className='w-full text-left p-3 capitalize text-gray-800 dark:text-gray-300'>
                          {filter} {filter !== 'all' && 'Languages'}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Desktop Filter Buttons */}
                <div className="hidden sm:flex items-center space-x-2">
                  {filterOptions.map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={`px-3 lg:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium capitalize transition-all ${activeFilter === filter
                        ? "bg-indigo-100 dark:shadow-lg text-slate-900"
                        : "text-slate-600 hover:text-gray-900 hover:bg-gray-100 dark:hover:text-white dark:hover:bg-lime-700"
                        }`}
                    >
                      {filter} {filter !== 'all' && <span className="hidden lg:inline transition-all duration-300">Languages</span>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Languages Grid - Responsive columns */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                {filteredLanguages.map((lang, idx) => (
                  <motion.div
                    key={idx}
                    className={`group/lang p-3 sm:p-4 lg:p-6 rounded-xl sm:rounded-2xl transition-all duration-300 
                      hover:scale-105 border`}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.15 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex justify-between items-start mb-2 sm:mb-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className={`font-semibold text-sm sm:text-base lg:text-lg truncate`}>
                            {lang.name}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full font-medium bg-primary text-white`}>
                            {lang.category}
                          </span>
                        </div>
                        <div className={`flex items-center space-x-2`}>
                          <div className={`px-2 py-1 rounded-full text-xs font-medium ${lang.trend === 'up'
                            ? "bg-green-400 dark:bg-green-900 transition-all duration-300"
                            : "bg-slate-400"
                            }`}>
                            {lang.trend === 'up' ? '↗ Growing' : '→ Stable'}
                          </div>
                        </div>
                      </div>
                      <span className={`font-bold text-lg sm:text-xl ml-2 `}>
                        {lang.level}%
                      </span>
                    </div>

                    <div className={`w-full h-3 sm:h-4 rounded-full overflow-hidden`}
                      role="progressbar"
                      aria-valuenow={lang.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${lang.name} proficiency: ${lang.level}%`}
                    >
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-1500 ease-out relative overflow-hidden"
                        style={{
                          width: isVisible ? `${lang.level}%` : "0%",
                          transitionDelay: `${800 + idx * 150}ms`
                        }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Stats Summary - Responsive grid */}
          <div className="mt-8 sm:mt-12 lg:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {[
              { label: "Technologies", value: "15+" },
              { label: "Languages", value: "5+" },
              { label: "Frameworks", value: "8+" },
              { label: "Tools", value: "12+" }
            ].map((stat, idx) => (
              <div
                key={idx}
                className={`text-center p-3 sm:p-4 lg:p-6 rounded-xl sm:rounded-2xl transition-all duration-500 
                  hover:scale-105 border`}
              >
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1 sm:mb-2 text-primary transition-all duration-300">
                  {stat.value}
                </div>
                <div className={`text-xs sm:text-sm font-medium transition-all duration-300`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState, useEffect } from 'react';
import { Code, Server, Database, Laptop } from 'lucide-react';

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Array<{ name: string; level: number }>;
  gradient: string;
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    icon: <Code className="h-6 w-6" />,
    gradient: "from-primary to-secondary",
    skills: [
      { name: "React.js", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "Tailwind CSS", level: 88 },
      { name: "HTML/CSS", level: 95 }
    ]
  },
  {
    title: "Backend",
    icon: <Server className="h-6 w-6" />,
    gradient: "from-secondary to-accent",
    skills: [
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 82 },
      { name: "Django", level: 75 },
      { name: "REST APIs", level: 85 }
    ]
  },
  {
    title: "Database & Tools",
    icon: <Database className="h-6 w-6" />,
    gradient: "from-accent to-primary",
    skills: [
      { name: "MongoDB", level: 85 },
      { name: "MySQL", level: 78 },
      { name: "Git", level: 90 },
      { name: "VS Code", level: 95 }
    ]
  }
];

const programmingLanguages = [
  { name: "JavaScript", level: 90 },
  { name: "Python", level: 80 },
  { name: "Java", level: 75 },
  { name: "C/C++", level: 85 }
];

export default function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const section = document.getElementById('skills');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-serif">
            Technical <span className="text-primary">Skills</span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {skillCategories.map((category, index) => (
              <div key={index} className="glass rounded-xl p-6">
                <div className="flex items-center mb-6">
                  <div className={`text-2xl mr-3 bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent`}>
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between mb-2">
                        <span data-testid={`skill-name-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                          {skill.name}
                        </span>
                        <span className="font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className={`bg-gradient-to-r ${category.gradient} h-2 rounded-full skill-progress transition-all duration-2000 ease-out`}
                          style={{ 
                            width: isVisible ? `${skill.level}%` : '0%'
                          }}
                          data-testid={`skill-progress-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          {/* Programming Languages */}
          <div className="glass rounded-xl p-6 md:col-span-2">
            <div className="flex items-center mb-6">
              <Laptop className="text-2xl text-primary mr-3 h-6 w-6" />
              <h3 className="text-xl font-semibold">Programming Languages</h3>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                {programmingLanguages.slice(0, 2).map((lang, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span data-testid={`lang-name-${lang.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                        {lang.name}
                      </span>
                      <span className="font-semibold text-primary">
                        {lang.level}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full skill-progress transition-all duration-2000 ease-out"
                        style={{ 
                          width: isVisible ? `${lang.level}%` : '0%'
                        }}
                        data-testid={`lang-progress-${lang.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                {programmingLanguages.slice(2).map((lang, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span data-testid={`lang-name-${lang.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                        {lang.name}
                      </span>
                      <span className="font-semibold text-primary">
                        {lang.level}%
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full skill-progress transition-all duration-2000 ease-out"
                        style={{ 
                          width: isVisible ? `${lang.level}%` : '0%'
                        }}
                        data-testid={`lang-progress-${lang.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

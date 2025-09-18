import { PROJECTS } from '@/utils/constants';
import { ExternalLink, Github, Check } from 'lucide-react';

export default function ProjectsSection() {
  const additionalProjects = [
    {
      name: "TaskFlow – Project Management Tool",
      techStack: ["React.js", "Node.js", "Socket.io", "MongoDB"],
      description: "Collaborative project management application with real-time updates, task tracking, and team collaboration features. Built with modern web technologies.",
      features: [
        "Kanban board interface",
        "Real-time collaboration",
        "Task assignment and tracking",
        "Progress analytics dashboard"
      ],
      githubLink: "https://github.com/keshavyadav5",
      liveDemo: "#",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      gradient: "from-accent/20 to-primary/20"
    },
    {
      name: "Personal Portfolio Website",
      techStack: ["React.js", "Tailwind", "Framer Motion", "EmailJS"],
      description: "Modern, responsive portfolio website with glassmorphism design, dark/light mode toggle, and interactive animations. Showcases projects and skills effectively.",
      features: [
        "Glassmorphism UI design",
        "Dark/Light mode toggle",
        "Responsive across all devices",
        "Contact form integration"
      ],
      githubLink: "https://github.com/keshavyadav5",
      liveDemo: "https://keshavyadavportfolio.netlify.app",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      gradient: "from-primary/20 to-accent/20"
    }
  ];

  const allProjects = [...PROJECTS, ...additionalProjects];

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-serif">
            Featured <span className="text-primary">Projects</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {allProjects.map((project, index) => (
              <div key={index} className="glass rounded-xl overflow-hidden project-card" data-testid={`project-card-${index}`}>
                <div className={`h-48 bg-gradient-to-br ${project.gradient || 'from-primary/20 to-secondary/20'} relative overflow-hidden`}>
                  <img 
                    src={project.image} 
                    alt={`${project.name} Interface`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3" data-testid={`project-title-${index}`}>
                    {project.name}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className={`px-3 py-1 rounded-full text-sm ${
                          techIndex % 4 === 0 ? 'bg-primary/20 text-primary' :
                          techIndex % 4 === 1 ? 'bg-secondary/20 text-secondary' :
                          techIndex % 4 === 2 ? 'bg-accent/20 text-accent' :
                          'bg-primary/20 text-primary'
                        }`}
                        data-testid={`project-tech-${index}-${techIndex}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold mb-2">Key Features:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center">
                          <Check className={`mr-2 h-3 w-3 ${
                            index % 3 === 0 ? 'text-primary' :
                            index % 3 === 1 ? 'text-secondary' :
                            'text-accent'
                          }`} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex gap-3">
                    <a 
                      href={project.liveDemo}
                      className={`flex-1 px-4 py-2 rounded-lg text-center font-medium transition-all transform hover:scale-105 flex items-center justify-center gap-2 ${
                        index % 3 === 0 ? 'bg-primary hover:bg-primary/90 text-primary-foreground' :
                        index % 3 === 1 ? 'bg-secondary hover:bg-secondary/90 text-secondary-foreground' :
                        'bg-accent hover:bg-accent/90 text-accent-foreground'
                      }`}
                      data-testid={`project-demo-${index}`}
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                    <a 
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-4 py-2 border rounded-lg transition-all hover:scale-105 ${
                        index % 3 === 0 ? 'border-primary text-primary hover:bg-primary hover:text-primary-foreground' :
                        index % 3 === 1 ? 'border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground' :
                        'border-accent text-accent hover:bg-accent hover:text-accent-foreground'
                      }`}
                      data-testid={`project-github-${index}`}
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <a 
              href="https://github.com/keshavyadav5"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-3 border border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full font-medium transition-all transform hover:scale-105 gap-2"
              data-testid="link-all-projects"
            >
              <Github className="h-4 w-4" />
              View All Projects on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

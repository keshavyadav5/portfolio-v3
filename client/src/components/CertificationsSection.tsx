import { CERTIFICATIONS } from '@/utils/constants';
import { Award, Tag, Code, Laptop, ExternalLink } from 'lucide-react';

const additionalCertifications = [
  {
    name: "JavaScript ES6+",
    issuer: "Coursera",
    description: "Modern JavaScript development with ES6+ features, async programming, and advanced concepts for building scalable applications.",
    skills: ["ES6+", "Async/Await", "Modules", "Promises"]
  },
  {
    name: "Full Stack Development",
    issuer: "Udemy",
    description: "Comprehensive full stack web development covering frontend and backend technologies, database design, and deployment strategies.",
    skills: ["MERN Stack", "REST APIs", "Authentication", "Deployment"]
  }
];

const allCertifications = [...CERTIFICATIONS, ...additionalCertifications];

const getIcon = (index: number) => {
  const icons = [Tag, Award, Code, Laptop];
  const Icon = icons[index % icons.length];
  return <Icon className="h-8 w-8" />;
};

const getColorClasses = (index: number) => {
  const colors = [
    { bg: 'bg-primary/20', text: 'text-primary', hover: 'hover:text-primary' },
    { bg: 'bg-secondary/20', text: 'text-secondary', hover: 'hover:text-secondary' },
    { bg: 'bg-accent/20', text: 'text-accent', hover: 'hover:text-accent' },
    { bg: 'bg-primary/20', text: 'text-primary', hover: 'hover:text-primary' }
  ];
  return colors[index % colors.length];
};

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-serif">
            Certifications & <span className="text-primary">Achievements</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {allCertifications.map((cert, index) => {
              const colors = getColorClasses(index);
              
              return (
                <div 
                  key={index} 
                  className="glass rounded-xl p-6 relative overflow-hidden dark:bg-slate-900 transition-all duration-300"
                  data-testid={`certification-card-${index}`}
                >
                  <div className={`absolute top-0 right-0 w-20 h-20 ${colors.bg} rounded-bl-full`}></div>
                  
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className={`mr-4 ${colors.text}`}>
                        {getIcon(index)}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold" data-testid={`cert-name-${index}`}>
                          {cert.name}
                        </h3>
                        <p className="text-muted-foreground">{cert.issuer}</p>
                      </div>
                    </div>
                    <ExternalLink 
                      className={`text-muted-foreground ${colors.hover} cursor-pointer transition-colors h-5 w-5`}
                    />
                  </div>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {cert.description}
                  </p>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Key Skills Covered:</h4>
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill, skillIndex) => (
                        <span 
                          key={skillIndex}
                          className={`px-2 py-1 ${colors.bg} ${colors.text} rounded text-xs`}
                          data-testid={`cert-skill-${index}-${skillIndex}`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

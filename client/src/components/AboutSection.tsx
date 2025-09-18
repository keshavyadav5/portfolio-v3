import { PERSONAL_INFO, EDUCATION } from '@/utils/constants';
import { MapPin, GraduationCap, Briefcase, Check } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-serif">
            About <span className="text-primary">Me</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold">{PERSONAL_INFO.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                I'm currently pursuing my Bachelor of Technology in Computer Science at {EDUCATION.university} 
                while gaining hands-on experience as a Frontend Developer intern at Enliven Technologies.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My expertise lies in the MERN stack, where I've built comprehensive applications including e-commerce 
                platforms and blogging systems. I'm passionate about creating scalable solutions and optimizing user experiences.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <MapPin className="text-primary h-5 w-5" />
                  <span>{PERSONAL_INFO.location}, Punjab</span>
                </div>
                <div className="flex items-center space-x-4">
                  <GraduationCap className="text-primary h-5 w-5" />
                  <span>{EDUCATION.degree} Computer Science • CGPA: {EDUCATION.cgpa}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Briefcase className="text-primary h-5 w-5" />
                  <span>Frontend Developer Intern</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="glass rounded-xl p-6">
                <h4 className="font-semibold mb-4">Quick Stats</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Projects Completed</span>
                    <span className="font-bold text-primary" data-testid="stat-projects">15+</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Technologies</span>
                    <span className="font-bold text-secondary" data-testid="stat-technologies">12+</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Certifications</span>
                    <span className="font-bold text-accent" data-testid="stat-certifications">5+</span>
                  </div>
                </div>
              </div>
              
              <div className="glass rounded-xl p-6">
                <h4 className="font-semibold mb-4">Current Focus</h4>
                <ul className="space-y-2 text-muted-foreground">
                  {['Advanced React patterns', 'Cloud deployment (AWS)', 'System design concepts'].map((focus, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <Check className="text-primary h-4 w-4" />
                      <span>{focus}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

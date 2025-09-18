import { WORK_EXPERIENCE, EDUCATION } from '@/utils/constants';
import { ArrowRight, Medal } from 'lucide-react';

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-serif">
            Work <span className="text-primary">Experience</span>
          </h2>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border transform md:-translate-x-1/2"></div>
            
            {/* Experience Item */}
            <div className="relative flex items-center mb-8">
              <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background transform md:-translate-x-1/2 z-10"></div>
              
              <div className="ml-12 md:ml-0 md:w-1/2 md:pr-8">
                <div className="glass rounded-xl p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-primary">
                        {WORK_EXPERIENCE[0].position} {WORK_EXPERIENCE[0].type}
                      </h3>
                      <p className="text-lg font-semibold">{WORK_EXPERIENCE[0].company}</p>
                    </div>
                    <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full mt-2 md:mt-0">
                      {WORK_EXPERIENCE[0].duration}
                    </span>
                  </div>
                  
                  <ul className="space-y-2 text-muted-foreground">
                    {WORK_EXPERIENCE[0].responsibilities.map((responsibility, index) => (
                      <li key={index} className="flex items-start">
                        <ArrowRight className="text-primary mt-1 mr-3 flex-shrink-0 h-4 w-4" />
                        <span>{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="mt-4 flex flex-wrap gap-2">
                    {['React.js', 'API Integration', 'Data Visualization', 'Git'].map((skill, index) => (
                      <span 
                        key={index}
                        className={`px-2 py-1 rounded text-sm ${
                          index % 4 === 0 ? 'bg-primary/20 text-primary' :
                          index % 4 === 1 ? 'bg-secondary/20 text-secondary' :
                          index % 4 === 2 ? 'bg-accent/20 text-accent' :
                          'bg-primary/20 text-primary'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Education Item */}
            <div className="relative flex items-center">
              <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-secondary rounded-full border-4 border-background transform md:-translate-x-1/2 z-10"></div>
              
              <div className="ml-12 md:ml-0 md:w-1/2 md:ml-1/2 md:pl-8">
                <div className="glass rounded-xl p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-secondary">{EDUCATION.degree}</h3>
                      <p className="text-lg font-semibold">{EDUCATION.major} Engineering</p>
                      <p className="text-muted-foreground">{EDUCATION.university}</p>
                    </div>
                    <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full mt-2 md:mt-0">
                      {EDUCATION.duration}
                    </span>
                  </div>
                  
                  <div className="flex items-center mb-4">
                    <Medal className="text-accent mr-3 h-5 w-5" />
                    <span className="font-semibold">CGPA: {EDUCATION.cgpa}</span>
                  </div>
                  
                  <p className="text-muted-foreground mb-4">
                    Pursuing comprehensive computer science education with focus on software development, 
                    algorithms, and system design. Active participation in coding competitions and tech events.
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {['Data Structures', 'Algorithms', 'Web Development', 'Database Systems'].map((subject, index) => (
                      <span 
                        key={index}
                        className={`px-2 py-1 rounded text-sm ${
                          index % 4 === 0 ? 'bg-secondary/20 text-secondary' :
                          index % 4 === 1 ? 'bg-accent/20 text-accent' :
                          index % 4 === 2 ? 'bg-primary/20 text-primary' :
                          'bg-secondary/20 text-secondary'
                        }`}
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

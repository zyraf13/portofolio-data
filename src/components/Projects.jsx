import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';

const Projects = () => {
  const [projectsData, setProjectsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('order_index', { ascending: true });
      
      if (error) {
        console.error('Error fetching projects:', error);
      } else {
        setProjectsData(data || []);
      }
      setLoading(false);
    };

    fetchProjects();
  }, []);

  return (
    <section className="py-section-gap-mobile md:py-section-gap-desktop relative z-20" id="projects">
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase mb-2">Portfolio</span>
          <h2 className="font-headline-md text-headline-md text-on-surface">Featured Projects</h2>
          <div className="w-16 h-1 bg-gradient-primary mt-4 rounded-full"></div>
        </div>

        {loading ? (
          <div className="text-center text-on-surface-variant font-body-md text-body-md">Loading projects...</div>
        ) : projectsData.length === 0 ? (
          <div className="text-center text-on-surface-variant font-body-md text-body-md">No projects found. Add some in Supabase!</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projectsData.map((project) => (
              <div key={project.id} className="glass-card p-8 rounded-xl glow-hover transition-all duration-300 flex flex-col h-full">
                {project.image_url && (
                  <img src={project.image_url} alt={project.title} className="w-full h-48 object-cover rounded-lg mb-6" />
                )}
                <h3 className="font-headline-sm text-headline-sm text-on-surface mb-3">{project.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {(project.tech_stack || []).map((tech, idx) => (
                    <span key={idx} className="text-primary font-label-caps text-label-caps bg-primary/10 px-3 py-1 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4 mt-auto">
                  {project.demo_url && (
                    <a href={project.demo_url} target="_blank" rel="noopener noreferrer" className="text-on-surface hover:text-primary transition-colors flex items-center gap-2 font-label-caps text-label-caps uppercase">
                      <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>visibility</span>
                      Live Demo
                    </a>
                  )}
                  {project.github_url && (
                    <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="text-on-surface hover:text-primary transition-colors flex items-center gap-2 font-label-caps text-label-caps uppercase">
                      <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>code</span>
                      Source
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;

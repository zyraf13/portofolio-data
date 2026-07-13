import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';

const Experience = () => {
  const [experienceData, setExperienceData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExperience = async () => {
      const { data, error } = await supabase
        .from('experience')
        .select('*')
        .order('order_index', { ascending: true });

      if (error) {
        console.error('Error fetching experience:', error);
      } else {
        setExperienceData(data || []);
      }
      setLoading(false);
    };

    fetchExperience();
  }, []);

  return (
    <section className="py-section-gap-mobile md:py-section-gap-desktop relative z-20" id="experience">
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase mb-2">Journey</span>
          <h2 className="font-headline-md text-headline-md text-on-surface">Experience</h2>
          <div className="w-16 h-1 bg-gradient-primary mt-4 rounded-full"></div>
        </div>

        {loading ? (
          <div className="text-center text-on-surface-variant font-body-md text-body-md">Loading experience...</div>
        ) : experienceData.length === 0 ? (
          <div className="text-center text-on-surface-variant font-body-md text-body-md">No experience found. Add some in Supabase!</div>
        ) : (
          <div className="max-w-3xl mx-auto relative">
            <div className="absolute left-[11px] top-0 bottom-0 timeline-line"></div>
            
            <div className="flex flex-col gap-12">
              {experienceData.map((exp) => (
                <div key={exp.id} className="relative pl-12 group">
                  <div className="absolute left-0 top-2 timeline-dot group-hover:scale-150 transition-transform duration-300"></div>
                  
                  <div className="glass-card p-6 rounded-xl group-hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                      <div>
                        <h3 className="font-headline-sm text-headline-sm text-on-surface">{exp.role}</h3>
                        <div className="text-primary font-body-md text-body-md">{exp.company}</div>
                      </div>
                      {exp.period && (
                        <div className="text-on-surface-variant font-label-caps text-label-caps mt-2 md:mt-0 uppercase bg-surface-variant/50 px-3 py-1 rounded-full inline-block w-max">
                          {exp.period}
                        </div>
                      )}
                    </div>
                    {exp.description && (
                      <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                        {exp.description}
                      </p>
                    )}
                    {exp.responsibilities && exp.responsibilities.length > 0 && (
                      <ul className="list-disc list-inside space-y-1 text-on-surface-variant font-body-md text-body-md">
                        {exp.responsibilities.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Experience;

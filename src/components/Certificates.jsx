import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';

const Certificates = () => {
  const [certificatesData, setCertificatesData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCertificates = async () => {
      const { data, error } = await supabase
        .from('certificates')
        .select('*')
        .order('order_index', { ascending: true });
      
      if (error) {
        console.error('Error fetching certificates:', error);
      } else {
        setCertificatesData(data || []);
      }
      setLoading(false);
    };

    fetchCertificates();
  }, []);

  return (
    <section className="py-section-gap-mobile md:py-section-gap-desktop relative z-20 bg-surface-container-low" id="certificates">
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase mb-2">Qualifications</span>
          <h2 className="font-headline-md text-headline-md text-on-surface">Certificates</h2>
          <div className="w-16 h-1 bg-gradient-primary mt-4 rounded-full"></div>
        </div>

        {loading ? (
          <div className="text-center text-on-surface-variant font-body-md text-body-md">Loading certificates...</div>
        ) : certificatesData.length === 0 ? (
          <div className="text-center text-on-surface-variant font-body-md text-body-md">No certificates found. Add some in Supabase!</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certificatesData.map((cert) => (
              <a href={cert.credential_url || cert.file_url || '#'} target="_blank" rel="noopener noreferrer" key={cert.id} className="glass-card p-6 rounded-xl flex items-center justify-between group hover:border-primary/50 transition-colors">
                <div>
                  <h3 className="font-body-lg text-body-lg text-on-surface group-hover:text-primary transition-colors">{cert.title}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-on-surface-variant font-body-md text-body-md">{cert.issuer}</span>
                    <span className="w-1 h-1 rounded-full bg-on-surface-variant/50"></span>
                    <span className="text-on-surface-variant font-label-caps text-label-caps">{cert.year}</span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors transform group-hover:translate-x-1 group-hover:-translate-y-1">
                  arrow_outward
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Certificates;

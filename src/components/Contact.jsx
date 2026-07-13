const Contact = () => {
  return (
    <section className="py-section-gap-mobile md:py-section-gap-desktop relative z-20" id="contact">
      <div className="max-w-container-max mx-auto px-gutter">
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase mb-2">Get in touch</span>
          <h2 className="font-headline-md text-headline-md text-on-surface">Contact Me</h2>
          <div className="w-16 h-1 bg-gradient-primary mt-4 rounded-full"></div>
        </div>

        <div className="max-w-2xl mx-auto glass-card p-8 md:p-12 rounded-xl">
          <form className="flex flex-col gap-6" onSubmit={(e) => {
            e.preventDefault();
            const name = e.target.name.value;
            const email = e.target.email.value;
            const message = e.target.message.value;
            window.location.href = `mailto:salmanalfaris543@gmail.com?subject=Contact from ${name}&body=${encodeURIComponent(message)}%0A%0AFrom: ${email}`;
          }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="font-label-caps text-label-caps text-on-surface-variant uppercase">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="bg-surface-variant border border-white/10 rounded-lg px-4 py-3 text-on-surface font-body-md focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="font-label-caps text-label-caps text-on-surface-variant uppercase">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="bg-surface-variant border border-white/10 rounded-lg px-4 py-3 text-on-surface font-body-md focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="font-label-caps text-label-caps text-on-surface-variant uppercase">Message</label>
              <textarea 
                id="message" 
                rows="5"
                className="bg-surface-variant border border-white/10 rounded-lg px-4 py-3 text-on-surface font-body-md focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                placeholder="How can I help you?"
              ></textarea>
            </div>
            
            <button 
              type="submit"
              className="mt-4 bg-gradient-primary text-white font-label-caps text-label-caps uppercase px-8 py-4 rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              Send Message
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>send</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

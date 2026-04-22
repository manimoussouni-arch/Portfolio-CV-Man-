import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mail, 
  Phone, 
  Linkedin, 
  MapPin, 
  Sparkles,
  Award,
  Globe,
  Terminal,
  Layers,
  Zap,
  Activity,
  Dribbble
} from "lucide-react";
import { cvData } from "./data";

const AbstractVisual = ({ className }: { className?: string }) => (
  <div className={`absolute pointer-events-none opacity-20 ${className}`}>
    <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
      <path d="M200 50V350M50 200H350" stroke="currentColor" strokeWidth="0.5" strokeDasharray="10 10" />
      <motion.rect 
        x="100" y="100" width="200" height="200" 
        stroke="currentColor" strokeWidth="1"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.path 
        d="M200 100L250 200L200 300L150 200Z" 
        stroke="currentColor" strokeWidth="1.5"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
    </svg>
  </div>
);

export default function App() {
  const [firstName, lastName] = cvData.name.split(' ');

  return (
    <div className="min-h-screen bg-luxe-bg text-luxe-ink selection:bg-luxe-accent selection:text-black relative overflow-x-hidden">
      
      {/* Abstract Background Elements */}
      <div className="fixed -top-24 -right-24 w-96 h-96 bg-luxe-accent/20 blur-[120px] rounded-full pointer-events-none z-0"></div>
      <div className="fixed bottom-1/4 -left-20 w-80 h-80 bg-luxe-tertiary/15 blur-[100px] rounded-full pointer-events-none z-0"></div>
      <div className="fixed bottom-10 right-1/4 w-64 h-64 bg-luxe-secondary/10 blur-[80px] rounded-full pointer-events-none z-0"></div>

      <div className="max-w-[1800px] mx-auto min-h-screen grid grid-cols-12 relative z-10">
        
        {/* SIDEBAR: Identity & Stats */}
        <aside className="col-span-12 lg:col-span-4 p-8 md:p-14 border-b lg:border-b-0 lg:border-r border-luxe-border bg-black/40 backdrop-blur-3xl flex flex-col justify-between relative overflow-hidden">
          <AbstractVisual className="top-[-100px] right-[-150px] text-luxe-accent/30 scale-150 rotate-12" />
          <div className="relative z-10">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "circOut" }}
              className="mb-16"
            >
              <div className="flex items-center gap-3 mb-6">
                <Zap className="text-luxe-accent animate-pulse" size={18} />
                <span className="font-display font-bold uppercase tracking-[0.4em] text-[10px] text-luxe-accent">Unique Professional Dossier</span>
              </div>
              <h1 className="font-display text-7xl md:text-[8rem] font-extrabold leading-[0.75] tracking-tighter uppercase break-words mb-8">
                {firstName}
                <span className="block text-transparent [-webkit-text-stroke:1.5px_#ff4d00] hover:text-luxe-accent transition-all duration-700 cursor-default">
                  {lastName}
                </span>
              </h1>
            </motion.div>

            <div className="space-y-16">
              {/* Contact Block */}
              <section>
                <h2 className="text-[10px] uppercase tracking-[0.5em] font-black text-luxe-muted mb-8 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-luxe-secondary rounded-full"></div>
                  Coordinates
                </h2>
                <div className="space-y-6">
                  <div className="group cursor-pointer">
                    <p className="text-[9px] uppercase tracking-[0.3em] text-luxe-muted/60 mb-1 group-hover:text-luxe-secondary transition-colors italic">Direct Communication</p>
                    <a href={`mailto:${cvData.contact.email}`} className="text-lg font-light tracking-tight hover:text-luxe-accent transition-colors block border-b border-white/5 pb-1">{cvData.contact.email}</a>
                  </div>
                  <div className="flex gap-12">
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.3em] text-luxe-muted/60 mb-1 italic">Phone</p>
                      <p className="font-medium">{cvData.contact.phone}</p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.3em] text-luxe-muted/60 mb-1 italic">Base</p>
                      <p className="font-medium capitalize">{cvData.contact.location.split(' / ')[0]}</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Training / Education Haus */}
              <section className="relative">
                <div className="absolute -right-12 top-0 opacity-10 pointer-events-none">
                  <Activity size={120} className="text-white rotate-90" />
                </div>
                <h2 className="text-[10px] uppercase tracking-[0.5em] font-black text-luxe-muted mb-8 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-luxe-tertiary rounded-full"></div>
                  Academics
                </h2>
                <div className="space-y-8 relative z-10">
                  {cvData.education.map((edu, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="group"
                    >
                      <p className="text-xs font-bold uppercase tracking-widest text-luxe-tertiary/70 group-hover:text-luxe-tertiary transition-colors mb-2">{edu.period}</p>
                      <h3 className="text-lg font-display font-bold leading-tight group-hover:translate-x-1 transition-transform">{edu.title}</h3>
                      <p className="text-sm italic font-serif opacity-60 mt-1">{edu.company}</p>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* Skills Quick Tagging Haus */}
              <section>
                <div className="flex flex-wrap gap-2">
                  {cvData.tech.map((t, i) => (
                    <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] font-bold uppercase tracking-widest hover:bg-luxe-secondary hover:text-black hover:border-luxe-secondary transition-all cursor-default relative overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                      {t}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </div>

          <div className="mt-20 pt-10 border-t border-white/5 text-[10px] uppercase tracking-[0.4em] text-luxe-muted/40 flex justify-between items-center relative z-10">
            <span className="italic">Curriculum Vitae 2024</span>
            <Globe size={14} className="hover:text-luxe-accent transition-colors cursor-pointer" />
          </div>
        </aside>

        {/* MAIN: Journey & Excellence Haus */}
        <main className="col-span-12 lg:col-span-8 p-6 md:p-14 lg:p-24 overflow-y-auto overflow-x-hidden relative scroll-smooth bg-black/10">
          <AbstractVisual className="bottom-[-100px] left-[-200px] text-luxe-secondary/20 scale-150 rotate-45" />
          
          <header className="mb-32 relative z-10 font-sans">
            <div className="absolute -left-20 -top-20 text-[20rem] font-display font-black text-white/[0.01] select-none pointer-events-none uppercase">
              BOLD
            </div>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-display font-bold uppercase tracking-[0.8em] text-luxe-accent mb-8"
            >
              Professional Synopsis
            </motion.p>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-3xl md:text-5xl font-serif italic leading-tight text-white/90 max-w-3xl"
            >
              "{cvData.profile}"
            </motion.p>
            <div className="h-px w-32 bg-luxe-accent mt-12 mb-4"></div>
            <div className="h-px w-16 bg-luxe-secondary opacity-50"></div>
          </header>

          {/* Professional Work Section Haus */}
          <section className="mb-40 relative z-10">
            <h2 className="font-display text-5xl md:text-6xl font-black uppercase mb-20 flex items-baseline gap-4">
              Works <span className="text-sm font-sans tracking-[0.5em] text-luxe-muted font-normal italic">/ 01</span>
            </h2>
            
            <div className="space-y-32">
              {cvData.experience.map((exp, i) => (
                <div key={i} className="grid grid-cols-1 md:grid-cols-12 gap-8 group relative">
                  <div className="md:col-span-3">
                    <span className="text-[10px] font-display font-bold text-luxe-muted uppercase tracking-[0.4em] sticky top-12 group-hover:text-luxe-accent transition-colors">
                      {exp.period}
                    </span>
                  </div>
                  <div className="md:col-span-9 relative">
                    <div className="absolute -left-8 top-0 bottom-0 w-px bg-white/5 group-hover:bg-luxe-accent/30 transition-colors"></div>
                    <h3 className="text-3xl md:text-4xl font-display font-bold italic tracking-tight mb-3 group-hover:translate-x-2 transition-transform duration-500">
                      {exp.title}
                    </h3>
                    <p className="text-luxe-accent/80 font-bold uppercase tracking-[0.2em] text-xs mb-8">{exp.company}</p>
                    <ul className="space-y-4 max-w-2xl">
                      {exp.description.map((bullet, idx) => (
                        <li key={idx} className="flex gap-4 text-luxe-ink/70 leading-relaxed text-sm md:text-lg hover:text-white transition-colors">
                          <span className="text-luxe-secondary mt-1.5 opacity-40 font-mono text-xs font-bold">/</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Savoir-Être & Athletic Power Haus */}
          <section className="mb-40 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 relative z-10">
            <AbstractVisual className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] text-white scale-[2.5]" />
            
            {/* The Spirit Section Haus */}
            <div className="space-y-16">
              <h2 className="font-display text-5xl font-black uppercase mb-12 flex items-baseline gap-4">
                Spirit <span className="text-sm font-sans tracking-[0.5em] text-luxe-muted font-normal italic">/ 02</span>
              </h2>
              <div className="grid grid-cols-1 gap-6">
                {cvData.skills.map((skill, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ x: 10 }}
                    className="flex justify-between items-center py-4 border-b border-white/5 group"
                  >
                    <span className="text-sm md:text-base font-bold uppercase tracking-widest group-hover:text-luxe-secondary transition-colors underline underline-offset-8 decoration-white/5 group-hover:decoration-luxe-secondary/30">{skill}</span>
                    <Sparkles className="text-white/10 group-hover:text-luxe-accent transition-colors" size={16} />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Athletic & Performance Section Haus */}
            <div className="space-y-12">
               <h2 className="font-display text-5xl font-black uppercase mb-12 flex items-baseline gap-4">
                Power <span className="text-sm font-sans tracking-[0.5em] text-luxe-muted font-normal italic">/ 03</span>
              </h2>
              {cvData.performance.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="p-8 bg-white/[0.02] border border-white/5 rounded-3xl relative overflow-hidden group hover:border-luxe-tertiary/30 transition-all duration-500 backdrop-blur-sm"
                >
                  <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Activity size={80} />
                  </div>
                  <p className="text-[10px] font-bold text-luxe-muted uppercase tracking-[0.4em] mb-4">{item.period}</p>
                  <h4 className="text-2xl font-display font-bold mb-2 uppercase">{item.title}</h4>
                  <p className="text-sm text-luxe-tertiary font-serif italic mb-6">{item.company}</p>
                  <p className="text-sm text-white/50 leading-relaxed italic border-l-2 border-luxe-accent pl-6">
                    {item.description[0]}
                  </p>
                </motion.div>
              ))}
              
              <div className="p-8 border-2 border-dashed border-white/5 rounded-3xl flex items-center justify-between group hover:border-luxe-accent/20 transition-all relative overflow-hidden">
                <div className="absolute inset-0 bg-transparent group-hover:bg-luxe-accent/[0.02] transition-colors"></div>
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-12 h-12 bg-luxe-accent/10 rounded-full flex items-center justify-center text-luxe-accent">
                    <Award size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest">Baccalauréat</p>
                    <p className="text-sm italic font-serif opacity-60">Grand Oral: 20/20</p>
                  </div>
                </div>
                <span className="text-2xl font-display font-black text-luxe-accent relative z-10">15,85</span>
              </div>
            </div>
          </section>

          {/* Footer Grid Haus */}
          <footer className="pt-20 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-[10px] uppercase tracking-[0.3em] text-luxe-muted/60 pb-12 relative z-10">
            <div className="space-y-4">
              <p className="font-black text-white/80">Available</p>
              <p>Immediately</p>
            </div>
            <div className="space-y-4">
              <p className="font-black text-white/80">Location</p>
              <p>Sanary / Aix</p>
            </div>
            <div className="space-y-4">
              <p className="font-black text-white/80">Contact</p>
              <p>{cvData.contact.phone}</p>
            </div>
            <div className="md:text-right flex flex-col justify-between items-end gap-6">
              <div className="flex gap-4">
                <a href="#" className="hover:text-luxe-accent transition-colors"><Dribbble size={20} /></a>
                <a 
                  href={`https://${cvData.contact.linkedin}`} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:text-luxe-secondary transition-colors"
                >
                  <Linkedin size={20} />
                </a>
                <a href={`mailto:${cvData.contact.email}`} className="hover:text-luxe-tertiary transition-colors"><Mail size={20} /></a>
              </div>
              <p>Digital Architecture &copy; 2024</p>
            </div>
          </footer>

        </main>
      </div>
    </div>
  );
}


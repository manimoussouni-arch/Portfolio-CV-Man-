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
      
      {/* Abstract Background Elements Haus */}
      <div className="fixed -top-24 -right-24 w-96 h-96 bg-luxe-accent/20 blur-[120px] rounded-full pointer-events-none z-0 animate-pulse"></div>
      <div className="fixed bottom-1/4 -left-20 w-80 h-80 bg-luxe-tertiary/15 blur-[100px] rounded-full pointer-events-none z-0 transition-all duration-[10s] hover:scale-150"></div>
      <div className="fixed bottom-10 right-1/4 w-64 h-64 bg-luxe-secondary/10 blur-[80px] rounded-full pointer-events-none z-0"></div>

      {/* Floating Action Bar (Unique Feature) Haus */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] hidden md:flex items-center gap-6 px-8 py-4 bg-black/40 backdrop-blur-2xl border border-white/10 rounded-full"
      >
        <div className="flex items-center gap-3 pr-6 border-r border-white/10">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
          <span className="text-[10px] font-black uppercase tracking-widest opacity-60">Status: Fast Response</span>
        </div>
        <div className="flex gap-8">
          <a href={`mailto:${cvData.contact.email}`} className="text-[10px] font-bold uppercase tracking-[0.2em] hover:text-luxe-accent transition-colors">Envoi Message</a>
          <a href={`tel:${cvData.contact.phone}`} className="text-[10px] font-bold uppercase tracking-[0.2em] hover:text-luxe-secondary transition-colors">Appel Direct</a>
          <a href={`https://${cvData.contact.linkedin}`} target="_blank" rel="noreferrer" className="text-[10px] font-bold uppercase tracking-[0.2em] hover:text-luxe-tertiary transition-colors">LinkedIn Connect</a>
        </div>
      </motion.div>

      <div className="flex flex-col lg:flex-row relative z-10 min-h-screen">
        
        {/* SIDEBAR: Identity & Stats Haus Haus */}
        <aside className="w-full lg:w-[320px] xl:w-[380px] p-6 md:p-8 xl:p-10 border-b lg:border-b-0 lg:border-r border-luxe-border bg-black/60 backdrop-blur-3xl lg:sticky lg:top-0 lg:h-screen flex flex-col relative overflow-hidden group shrink-0">
          <AbstractVisual className="top-[-100px] right-[-150px] text-luxe-accent/30 scale-150 rotate-12 group-hover:rotate-45 transition-transform duration-[20s]" />
          <AbstractVisual className="bottom-[-150px] left-[-150px] text-luxe-tertiary/20 scale-110" />
          
          <div className="relative z-10 flex flex-col h-full overflow-hidden">
            <div className="flex-1 overflow-y-auto custom-scrollbar pr-4 py-4 space-y-16">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "circOut" }}
                className="mb-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Zap className="text-luxe-accent animate-pulse" size={16} />
                  <span className="font-display font-bold uppercase tracking-[0.4em] text-[9px] text-luxe-accent">Strategic Identity Matrix</span>
                </div>
                <h1 className="font-display text-5xl xl:text-7xl font-extrabold leading-[0.8] tracking-tighter uppercase break-words mb-8">
                  {firstName}
                  <span className="block text-transparent [-webkit-text-stroke:1.5px_#ff4d00] hover:text-luxe-accent transition-all duration-700 cursor-default">
                    {lastName}
                  </span>
                </h1>
                {/* LinkedIn under Hero Haus */}
                <motion.a 
                  href={`https://${cvData.contact.linkedin}`}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.02 }}
                  className="inline-flex items-center gap-4 px-4 py-2 bg-luxe-accent/10 border border-luxe-accent/30 rounded-xl group/link hover:bg-luxe-accent hover:text-black transition-all duration-500"
                >
                  <Linkedin size={18} className="group-hover/link:rotate-12 transition-transform" />
                  <span className="text-[9px] font-black uppercase tracking-[0.3em]">Network Connection</span>
                </motion.a>
              </motion.div>

              <div className="space-y-20 pb-12">
              {/* Contact Block Haus Haus */}
              <section className="p-10 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <Mail size={40} />
                </div>
                <h2 className="text-[10px] uppercase tracking-[0.6em] font-black text-luxe-muted mb-10 flex items-center gap-3">
                  <div className="w-2 h-2 bg-luxe-secondary rounded-full animate-pulse shadow-[0_0_10px_rgba(0,229,255,0.5)]"></div>
                  Global Access
                </h2>
                <div className="space-y-8">
                  <div className="group cursor-pointer">
                    <p className="text-[9px] uppercase tracking-[0.4em] text-luxe-muted/60 mb-2 group-hover:text-luxe-secondary transition-colors italic">Direct Communication</p>
                    <a href={`mailto:${cvData.contact.email}`} className="text-xl font-light tracking-tight hover:text-luxe-accent transition-colors block border-b border-white/5 pb-2">{cvData.contact.email}</a>
                  </div>
                  <div className="flex flex-col gap-6">
                    <div className="flex justify-between items-center bg-white/[0.02] p-4 rounded-xl border border-white/5">
                      <p className="text-[9px] uppercase tracking-[0.4em] text-luxe-muted/60 italic">Line</p>
                      <p className="font-medium text-base text-white/90">{cvData.contact.phone}</p>
                    </div>
                    <div className="flex justify-between items-center bg-white/[0.02] p-4 rounded-xl border border-white/5">
                      <p className="text-[9px] uppercase tracking-[0.4em] text-luxe-muted/60 italic">HQ</p>
                      <p className="font-medium text-base text-white/90 capitalize text-right">{cvData.contact.location}</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Training / Education Haus Haus */}
              <section className="relative group/edu pt-8">
                <div className="absolute -right-16 top-0 opacity-10 pointer-events-none group-hover/edu:opacity-30 transition-all duration-1000 scale-150">
                  <Activity size={200} className="text-white rotate-12" />
                </div>
                <h2 className="text-[10px] uppercase tracking-[0.6em] font-black text-luxe-muted mb-12 flex items-center gap-3">
                  <div className="w-2 h-2 bg-luxe-tertiary rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]"></div>
                  Academic Path
                </h2>
                <div className="space-y-16 relative z-10">
                  {cvData.education.map((edu, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.2 }}
                      className="group/item relative pl-8"
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-white/5 group-hover/item:bg-luxe-tertiary transition-all duration-500 rounded-full"></div>
                      <p className="text-xs font-bold uppercase tracking-[0.3em] text-luxe-tertiary group-hover/item:text-white transition-colors mb-4">{edu.period}</p>
                      <h3 className="text-2xl font-display font-extrabold leading-tight mb-2 group-hover/item:translate-x-2 transition-transform">{edu.title}</h3>
                      <p className="text-sm italic font-serif text-white/40 mb-6 leading-relaxed border-l border-white/10 pl-4">{edu.company}</p>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* Skills Quick Tagging Haus Haus */}
              <section className="p-8 bg-black/40 border border-white/10 rounded-3xl backdrop-blur-2xl">
                <p className="text-[10px] font-black uppercase tracking-[0.5em] text-luxe-accent mb-8 flex items-center gap-2">
                  <Terminal size={14} /> Skills Matrix
                </p>
                <div className="flex flex-wrap gap-3">
                  {cvData.tech.map((t, i) => (
                    <span key={i} className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-luxe-accent hover:text-black hover:border-luxe-accent hover:-rotate-2 transition-all cursor-default relative overflow-hidden group/tag">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/tag:translate-x-full transition-transform duration-1000"></div>
                      {t}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-white/5 text-[9px] uppercase tracking-[0.4em] text-luxe-muted/40 flex justify-between items-center relative z-10 shrink-0">
          <span className="italic">Architect &copy; 2025</span>
          <Globe size={12} className="hover:text-luxe-accent transition-colors" />
        </div>
      </aside>

        {/* MAIN: Journey & Excellence Haus Haus */}
        <main className="flex-1 p-6 lg:pl-6 lg:pr-12 lg:py-16 xl:pl-8 xl:pr-20 relative bg-gradient-to-br from-black/20 via-transparent to-black/20 overflow-hidden">
          <AbstractVisual className="top-1/4 right-[-200px] text-luxe-accent/10 scale-[2] blur-sm" />
          <AbstractVisual className="bottom-[-100px] left-[-200px] text-luxe-secondary/20 scale-150 rotate-45" />
          
          <header className="mb-32 relative z-10 font-sans">
            <div className="absolute -left-10 top-[-100px] text-[18vw] font-display font-black text-white/[0.012] select-none pointer-events-none uppercase tracking-tighter whitespace-nowrap">
              EXCEL
            </div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="h-px w-16 bg-luxe-accent"></div>
              <p className="text-xs font-display font-bold uppercase tracking-[0.8em] text-luxe-accent">Manifesto</p>
            </motion.div>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-3xl md:text-5xl lg:text-6xl font-serif italic font-light leading-[1.1] text-white/95 max-w-5xl"
            >
              {cvData.profile}
            </motion.p>
            <div className="mt-16 flex gap-4">
              <div className="h-1 w-1 bg-luxe-accent rounded-full"></div>
              <div className="h-1 w-12 bg-luxe-accent opacity-30 rounded-full"></div>
              <div className="h-1 w-24 bg-white opacity-5 rounded-full"></div>
            </div>
          </header>

          {/* Professional Work Section Haus */}
          <section className="mb-48 relative z-10">
            <div className="flex items-center gap-6 mb-24 font-display">
              <h2 className="text-6xl md:text-8xl font-black uppercase">Works</h2>
              <div className="h-px flex-1 bg-white/5"></div>
              <span className="text-lg tracking-[0.5em] text-luxe-muted italic">/ 01</span>
            </div>
            
            <div className="space-y-32">
              {cvData.experience.map((exp, i) => (
                <div key={i} className="grid grid-cols-1 md:grid-cols-12 gap-8 group relative">
                  <div className="md:col-span-3">
                    <div className="sticky top-24 space-y-4">
                      <span className="text-[10px] font-display font-black text-luxe-muted uppercase tracking-[0.5em] group-hover:text-luxe-accent transition-colors block">
                        {exp.period}
                      </span>
                      <div className="w-10 h-px bg-white/10 group-hover:w-full group-hover:bg-luxe-accent/50 transition-all duration-700"></div>
                    </div>
                  </div>
                  <div className="md:col-span-9 relative p-8 bg-white/[0.015] border border-white/5 rounded-[1.5rem] hover:bg-white/[0.03] transition-all duration-500 backdrop-blur-sm group/card">
                    <AbstractVisual className="top-0 right-0 opacity-0 group-hover/card:opacity-10 transition-opacity scale-50" />
                    <h3 className="text-3xl lg:text-4xl xl:text-5xl font-display font-bold italic tracking-tighter mb-4 group-hover/card:translate-x-2 transition-transform duration-500">
                      {exp.title}
                    </h3>
                    <p className="text-luxe-accent font-black uppercase tracking-[0.3em] text-[10px] mb-8">{exp.company}</p>
                    <ul className="space-y-4">
                      {exp.description.map((bullet, idx) => (
                        <li key={idx} className="flex gap-4 text-luxe-ink/80 leading-relaxed text-sm xl:text-lg font-light hover:text-white transition-all">
                          <span className="text-luxe-secondary mt-1 opacity-60 font-mono text-[10px]">0{idx + 1}</span>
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
          <section className="mb-48 grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 relative z-10">
            <AbstractVisual className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] text-white scale-[3]" />
            
            {/* The Spirit Section Haus */}
            <div className="space-y-20">
              <div className="flex items-center gap-6 mb-16">
                <h2 className="font-display text-6xl font-black uppercase">Spirit</h2>
                <div className="h-px flex-1 bg-white/5"></div>
                <span className="text-sm tracking-[0.5em] text-luxe-muted italic">/ 02</span>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {cvData.skills.map((skill, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ x: 15 }}
                    className="flex justify-between items-center p-8 bg-black/40 border border-white/5 rounded-2xl group hover:bg-luxe-secondary/5 hover:border-luxe-secondary/20 transition-all duration-500 backdrop-blur-sm"
                  >
                    <span className="text-base md:text-xl font-bold uppercase tracking-widest group-hover:text-luxe-secondary transition-colors">{skill}</span>
                    <Sparkles className="text-white/10 group-hover:text-luxe-accent transition-colors rotate-12" size={24} />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Athletic & Performance Section Haus */}
            <div className="space-y-20">
              <div className="flex items-center gap-6 mb-16">
                <h2 className="font-display text-6xl font-black uppercase">Power</h2>
                <div className="h-px flex-1 bg-white/5"></div>
                <span className="text-sm tracking-[0.5em] text-luxe-muted italic">/ 03</span>
              </div>
              <div className="space-y-12">
                {cvData.performance.map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="p-10 bg-black/40 border border-white/5 rounded-[2.5rem] relative overflow-hidden group hover:border-luxe-tertiary transition-all duration-700 backdrop-blur-2xl"
                  >
                    <div className="absolute -top-10 -right-10 opacity-[0.03] group-hover:opacity-10 transition-all transform group-hover:-rotate-12">
                      <Activity size={240} />
                    </div>
                    <p className="text-[10px] font-black text-luxe-muted uppercase tracking-[0.5em] mb-6">{item.period}</p>
                    <h4 className="text-3xl font-display font-extrabold mb-3 uppercase tracking-tighter">{item.title}</h4>
                    <p className="text-sm text-luxe-tertiary font-serif italic mb-10 tracking-wide">{item.company}</p>
                    <div className="space-y-4">
                      {item.description.map((line, idx) => (
                        <p key={idx} className="text-lg text-white/60 leading-relaxed font-light border-l border-white/10 pl-6 group-hover:border-luxe-accent transition-colors italic">
                          {line}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                ))}
                
                {/* Academic Excellence Highlight Haus Haus */}
                <div className="p-6 md:p-8 bg-black/40 border border-luxe-accent/30 rounded-3xl flex flex-wrap items-center justify-between gap-8 group relative overflow-visible">
                  <div className="absolute inset-0 bg-luxe-accent/5 rounded-3xl"></div>
                  <div className="flex items-center gap-6 relative z-10">
                    <div className="w-12 h-12 bg-luxe-accent rounded-xl flex items-center justify-center text-black shadow-[0_0_20px_rgba(255,77,0,0.3)] shrink-0">
                      <Award size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.4em] text-luxe-accent mb-1">Cursus Excellence</p>
                      <h4 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight">Baccalauréat Mention TB</h4>
                      <p className="text-xs md:text-sm italic font-serif text-white/50">Spécialité Droit & Grands Enjeux</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-start md:items-end relative z-10 shrink-0 border-l border-white/10 pl-6 md:pl-0">
                    <div className="flex items-baseline gap-2">
                       <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Moyenne</span>
                       <p className="text-5xl md:text-7xl font-display font-black text-luxe-accent leading-none">15,85</p>
                    </div>
                    <p className="text-[10px] italic text-luxe-accent/60 mt-2 font-serif font-black uppercase tracking-widest">/ 20</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Artistic Vision Quote Section (New to fill space) Haus */}
          <section className="mb-48 relative z-10 py-32 border-y border-white/5">
            <div className="space-y-12">
               <h2 className="font-display text-4xl font-black uppercase flex items-center gap-6 opacity-30">
                Vision <div className="h-px w-24 bg-white/10"></div>
              </h2>
              <p className="text-5xl md:text-7xl font-serif italic text-luxe-secondary leading-tight max-w-6xl">
                "L'excellence n'est pas un acte, mais une habitude. Chaque pixel, chaque brief, chaque mouvement est une opportunité de précision."
              </p>
              <div className="flex gap-4">
                <span className="w-12 h-px bg-luxe-accent inline-block self-center"></span>
                <span className="text-xs font-black uppercase tracking-widest text-luxe-muted">Strategic Mindset</span>
              </div>
            </div>
          </section>

          {/* Final Message / CTA Area Haus */}
          <section className="mb-40 py-24 border-y border-white/10 text-center relative overflow-hidden group">
            <AbstractVisual className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/5 scale-[4]" />
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-5xl md:text-8xl font-display font-black uppercase mb-10 tracking-tighter relative z-10"
            >
              Let's build the <span className="italic text-transparent [-webkit-text-stroke:1px_white]">Future</span>
            </motion.h2>
            <motion.div className="flex justify-center gap-8 relative z-10">
              <a href={`mailto:${cvData.contact.email}`} className="px-10 py-4 bg-white text-black font-black uppercase text-xs tracking-widest hover:bg-luxe-accent transition-colors rounded-full">Get In Touch</a>
              <a href={`https://${cvData.contact.linkedin}`} target="_blank" rel="noreferrer" className="px-10 py-4 border border-white/20 text-white font-black uppercase text-xs tracking-widest hover:border-white transition-colors rounded-full">Follow Journey</a>
            </motion.div>
          </section>

          {/* Footer Grid Haus */}
          <footer className="pt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-[10px] uppercase tracking-[0.3em] text-luxe-muted/60 pb-12 relative z-10">
            <div className="space-y-4">
              <p className="font-black text-white/80">Available</p>
              <p>Immediately · Internship/Alternance</p>
            </div>
            <div className="space-y-4">
              <p className="font-black text-white/80">Base Locations</p>
              <p>{cvData.contact.location}</p>
            </div>
            <div className="space-y-4">
              <p className="font-black text-white/80">Secure Comms</p>
              <p>{cvData.contact.phone}</p>
            </div>
            <div className="md:text-right flex flex-col justify-between items-end gap-6">
              <div className="flex gap-6">
                <a href="#" className="hover:text-luxe-accent transition-all hover:scale-110"><Dribbble size={20} /></a>
                <a 
                  href={`https://${cvData.contact.linkedin}`} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:text-luxe-secondary transition-all hover:scale-110"
                >
                  <Linkedin size={20} />
                </a>
                <a href={`mailto:${cvData.contact.email}`} className="hover:text-luxe-tertiary transition-all hover:scale-110"><Mail size={20} /></a>
              </div>
              <p className="opacity-40 tracking-[0.5em]">Digital Architecture &copy; 2025 · Crafted with Passion</p>
            </div>
          </footer>

        </main>
      </div>
    </div>
  );
}


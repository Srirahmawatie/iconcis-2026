import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Cpu, 
  Calendar, 
  MapPin, 
  Users, 
  FileText, 
  ChevronRight, 
  Menu, 
  X, 
  Mail, 
  Globe,
  Award,
  BookOpen,
  Mic2,
  Lock,
  Zap
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Speakers', href: '#speakers' },
    { name: 'Call for Papers', href: '#cfp' },
    { name: 'Dates', href: '#dates' },
    { name: 'Venue', href: '#venue' },
    { name: 'Committee', href: '#committee' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      scrolled ? "bg-cyber-dark/80 backdrop-blur-lg border-bottom border-white/10" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-cyber-blue rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,242,255,0.3)]">
            <Shield className="text-cyber-dark w-6 h-6" />
          </div>
          <span className="font-display font-bold text-xl tracking-tighter">
            IConCIS <span className="text-cyber-blue">2026</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-slate-400 hover:text-cyber-blue transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="cyber-button cyber-button-primary py-2 px-5 text-xs">
            Register Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-200" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-cyber-dark border-b border-white/10 p-6 md:hidden flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-lg font-medium text-slate-300"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button className="cyber-button cyber-button-primary w-full">
              Register Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ title, subtitle, badge, center = false }: { title: string, subtitle?: string, badge?: string, center?: boolean }) => (
  <div className={cn("mb-12", center && "flex flex-col items-center text-center")}>
    {badge && (
      <span className="inline-block px-3 py-1 rounded-full bg-cyber-blue/10 border border-cyber-blue/20 text-cyber-blue text-[10px] font-bold uppercase tracking-widest mb-4">
        {badge}
      </span>
    )}
    <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
      {title}
    </h2>
    {subtitle && <p className={cn("text-slate-400 text-lg", center ? "max-w-3xl mx-auto" : "max-w-2xl")}>{subtitle}</p>}
  </div>
);

const SpeakerCard = ({ name, role, org, image }: { name: string, role: string, org: string, image: string }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="glass-card overflow-hidden group"
  >
    <div className="aspect-[4/5] relative overflow-hidden">
      <img 
        src={image} 
        alt={name} 
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-cyber-dark via-transparent to-transparent opacity-60" />
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold mb-1 group-hover:text-cyber-blue transition-colors">{name}</h3>
      <p className="text-cyber-blue/80 text-sm font-medium mb-2">{role}</p>
      <p className="text-slate-500 text-xs">{org}</p>
    </div>
  </motion.div>
);

const ImportantDate = ({ date, event, isPast = false }: { date: string, event: string, isPast?: boolean }) => (
  <div className={cn(
    "flex items-start gap-6 p-6 rounded-xl border transition-all duration-300",
    isPast ? "bg-white/5 border-white/5 opacity-50" : "bg-cyber-blue/5 border-cyber-blue/20 shadow-[0_0_20px_rgba(0,242,255,0.05)]"
  )}>
    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-cyber-blue/10 flex items-center justify-center border border-cyber-blue/20">
      <Calendar className="text-cyber-blue w-6 h-6" />
    </div>
    <div>
      <p className="text-cyber-blue font-mono text-sm mb-1">{date}</p>
      <h4 className="text-lg font-bold text-slate-200">{event}</h4>
    </div>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-cyber-blue selection:text-cyber-dark">
      <Navbar />

      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyber-blue/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyber-purple/20 rounded-full blur-[120px]" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-dark/50 to-cyber-dark" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyber-blue opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyber-blue"></span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                Jakarta, 3-4 December 2026
              </span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-display font-bold leading-[0.9] mb-8 tracking-tighter">
              International Conference on <br />
              <span className="cyber-gradient-text">Cybersecurity</span> & <br />
              <span className="cyber-gradient-text">Intelligent Systems</span>
            </h1>
            
            <p className="text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
              Join global experts, researchers, and industry leaders at IConCIS 2026 to explore the future of secure intelligence and resilient digital ecosystems.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="cyber-button cyber-button-primary flex items-center gap-2">
                Submit Your Paper <ChevronRight size={18} />
              </button>
              <button className="cyber-button cyber-button-outline">
                View Schedule
              </button>
            </div>

            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-10">
              <div>
                <p className="text-cyber-blue font-display text-3xl font-bold">20+</p>
                <p className="text-slate-500 text-xs uppercase tracking-widest mt-1">Keynote Speakers</p>
              </div>
              <div>
                <p className="text-cyber-blue font-display text-3xl font-bold">500+</p>
                <p className="text-slate-500 text-xs uppercase tracking-widest mt-1">Attendees</p>
              </div>
              <div>
                <p className="text-cyber-blue font-display text-3xl font-bold">100+</p>
                <p className="text-slate-500 text-xs uppercase tracking-widest mt-1">Research Papers</p>
              </div>
              <div>
                <p className="text-cyber-blue font-display text-3xl font-bold">15+</p>
                <p className="text-slate-500 text-xs uppercase tracking-widest mt-1">Countries</p>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading 
                badge="The Conference"
                title="Advancing the Frontiers of Secure Intelligence"
                subtitle="IConCIS 2026 provides a premier interdisciplinary platform for researchers, practitioners and educators to present and discuss the most recent innovations, trends, and concerns."
              />
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-cyber-purple/10 flex items-center justify-center border border-cyber-purple/20">
                    <Lock className="text-cyber-purple w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Cybersecurity Resilience</h4>
                    <p className="text-slate-400 text-sm">Exploring zero-trust architectures, threat intelligence, and post-quantum cryptography.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-cyber-blue/10 flex items-center justify-center border border-cyber-blue/20">
                    <Cpu className="text-cyber-blue w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Intelligent Systems</h4>
                    <p className="text-slate-400 text-sm">Deep learning, autonomous agents, and human-centric AI for complex problem solving.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                    <Zap className="text-emerald-500 w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Emerging Tech</h4>
                    <p className="text-slate-400 text-sm">Blockchain applications, IoT security, and the intersection of 6G and AI.</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/cyber-conf/800/800" 
                  alt="Cybersecurity Conference" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 glass-card p-8 max-w-xs hidden md:block">
                <p className="text-cyber-blue font-display text-4xl font-bold mb-2">IEEE</p>
                <p className="text-slate-300 text-sm font-medium">Technically co-sponsored by IEEE Indonesia Section</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Speakers Section */}
      <section id="speakers" className="py-24 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            badge="Expert Insights"
            title="Keynote Speakers"
            subtitle="Hear from the visionaries shaping the future of global cybersecurity and intelligent systems."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <SpeakerCard 
              name="Dr. Elena Vance"
              role="Director of AI Ethics"
              org="Global Tech Institute"
              image="https://picsum.photos/seed/speaker1/400/500"
            />
            <SpeakerCard 
              name="Prof. Marcus Thorne"
              role="Head of Cybersecurity"
              org="University of Oxford"
              image="https://picsum.photos/seed/speaker2/400/500"
            />
            <SpeakerCard 
              name="Sarah Jenkins"
              role="CTO, CyberShield"
              org="Silicon Valley"
              image="https://picsum.photos/seed/speaker3/400/500"
            />
            <SpeakerCard 
              name="Dr. Kenji Sato"
              role="Lead Researcher"
              org="National AI Lab, Japan"
              image="https://picsum.photos/seed/speaker4/400/500"
            />
          </div>
        </div>
      </section>

      {/* Call for Papers Section */}
      <section id="cfp" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="glass-card p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyber-blue/10 rounded-full blur-[80px] -mr-32 -mt-32" />
            <div className="relative z-10">
              <SectionHeading 
                badge="Submissions"
                title="Call for Papers"
                subtitle="We invite authors to submit original research papers in all areas of Cybersecurity and Intelligent Systems."
              />
              <div className="grid md:grid-cols-3 gap-12">
                <div className="space-y-4">
                  <h4 className="text-xl font-bold flex items-center gap-2">
                    <Shield className="text-cyber-blue" size={20} /> Cybersecurity
                  </h4>
                  <ul className="text-slate-400 text-sm space-y-2 list-disc list-inside">
                    <li>Network & Cloud Security</li>
                    <li>Cryptography & Privacy</li>
                    <li>Threat Intelligence</li>
                    <li>Blockchain & Distributed Ledger</li>
                    <li>Digital Forensics</li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="text-xl font-bold flex items-center gap-2">
                    <Cpu className="text-cyber-purple" size={20} /> Intelligent Systems
                  </h4>
                  <ul className="text-slate-400 text-sm space-y-2 list-disc list-inside">
                    <li>Machine Learning & Deep Learning</li>
                    <li>Natural Language Processing</li>
                    <li>Robotics & Autonomous Systems</li>
                    <li>AI in Healthcare & Finance</li>
                    <li>Explainable AI (XAI)</li>
                  </ul>
                </div>
                <div className="flex flex-col justify-center gap-4">
                  <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-xs text-slate-500 uppercase tracking-widest mb-2">Submission Portal</p>
                    <p className="text-sm text-slate-300 mb-4">All papers must be submitted via the EasyChair system.</p>
                    <button className="cyber-button cyber-button-primary w-full text-xs">
                      Submit via EasyChair
                    </button>
                  </div>
                  <div className="flex items-center gap-2 text-cyber-blue text-sm font-medium px-2">
                    <FileText size={16} />
                    <a href="#" className="hover:underline">Download Paper Template (IEEE)</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Important Dates Section */}
      <section id="dates" className="py-24 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            badge="Timeline"
            title="Important Dates"
            subtitle="Mark your calendar with these critical deadlines for paper submission and registration."
          />
          <div className="grid md:grid-cols-2 gap-6">
            <ImportantDate date="July 15, 2026" event="Paper Submission Deadline" />
            <ImportantDate date="August 30, 2026" event="Notification of Acceptance" />
            <ImportantDate date="September 20, 2026" event="Camera-Ready Submission" />
            <ImportantDate date="October 10, 2026" event="Early Bird Registration Ends" />
            <ImportantDate date="December 3-4, 2026" event="Conference Days" />
          </div>
        </div>
      </section>

      {/* Venue Section */}
      <section id="venue" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading 
                badge="Location"
                title="Menara Merdeka, Jakarta"
                subtitle="Experience the conference in the heart of Indonesia's vibrant capital city."
              />
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-cyber-blue mt-1" />
                  <div>
                    <h4 className="font-bold text-lg">Address</h4>
                    <p className="text-slate-400">Jl. Budi Kemuliaan I No.2, Gambir, Jakarta Pusat, 10110</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Users className="text-cyber-blue mt-1" />
                  <div>
                    <h4 className="font-bold text-lg">Capacity</h4>
                    <p className="text-slate-400">Grand Ballroom with state-of-the-art audiovisual facilities for up to 600 delegates.</p>
                  </div>
                </div>
                <button 
                  onClick={() => window.open('https://www.google.com/maps?gs_lcrp=EgZjaHJvbWUqEAgBEC4YrwEYxwEYgAQYjgUyCggAEAAY4wIYgAQyEAgBEC4YrwEYxwEYgAQYjgUyCAgCEAAYFhgeMggIAxAAGBYYHjIICAQQABgWGB4yCAgFEAAYFhgeMggIBhAAGBYYHjIICAcQABgWGB4yCAgIEAAYFhgeMggICRAAGBYYHtIBCDYxNDBqMGo3qAIAsAIA&um=1&ie=UTF-8&fb=1&gl=id&sa=X&geocode=KZ8bDPgq9GkuMWqqbbN-V0mZ&daddr=Jl.+Budi+Kemuliaan+No.I+No.2,+RT.2/RW.3,+Gambir,+Kecamatan+Gambir,+Kota+Jakarta+Pusat,+Daerah+Khusus+Ibukota+Jakarta+10110', '_blank')}
                  className="cyber-button cyber-button-outline flex items-center gap-2"
                >
                  Get Directions <Globe size={18} />
                </button>
              </div>
            </motion.div>
            <div className="h-[400px] rounded-3xl overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-500">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.658253685453!2d106.82079421534015!3d-6.17659139552831!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f67969300001%3A0x7777777777777777!2sMenara%20Merdeka!5e0!3m2!1sen!2sid!4v1709580000000!5m2!1sen!2sid" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <section id="committee" className="py-24 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            badge="Organization"
            title="Conference Committee"
            subtitle="The dedicated team working behind the scenes to make IConCIS 2026 a success."
            center
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">
            <div className="p-8 glass-card">
              <h4 className="text-cyber-blue font-display text-xl font-bold mb-4">Advisory Board</h4>
              <ul className="text-slate-400 text-sm space-y-3">
                <li>Prof. Dr. Ir. Budi Rahardjo (ITB)</li>
                <li>Dr. Pratama Persadha (CISSReC)</li>
                <li>Prof. Dr. Wisnu Jatmiko (UI)</li>
              </ul>
            </div>
            <div className="p-8 glass-card border-cyber-blue/30 shadow-[0_0_30px_rgba(0,242,255,0.1)]">
              <h4 className="text-cyber-blue font-display text-xl font-bold mb-4">General Chairs</h4>
              <ul className="text-slate-400 text-sm space-y-3">
                <li>Dr. Ahmad Rifai (Poltek SSN)</li>
                <li>Prof. Dr. Sarah Miller (MIT)</li>
              </ul>
            </div>
            <div className="p-8 glass-card">
              <h4 className="text-cyber-blue font-display text-xl font-bold mb-4">Program Chairs</h4>
              <ul className="text-slate-400 text-sm space-y-3">
                <li>Dr. Linda Watson (Stanford)</li>
                <li>Dr. Taufik Hidayat (Poltek SSN)</li>
                <li>Dr. Maria Garcia (UPM)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-cyber-dark border-t border-white/10 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-cyber-blue rounded-lg flex items-center justify-center">
                  <Shield className="text-cyber-dark w-6 h-6" />
                </div>
                <span className="font-display font-bold text-2xl tracking-tighter">
                  IConCIS <span className="text-cyber-blue">2026</span>
                </span>
              </div>
              <p className="text-slate-500 max-w-sm mb-8">
                International Conference on Cybersecurity and Intelligent Systems. 
                Fostering innovation and collaboration in the digital age.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-cyber-blue hover:bg-white/10 transition-all">
                  <Mail size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-cyber-blue hover:bg-white/10 transition-all">
                  <Globe size={20} />
                </a>
              </div>
            </div>
            <div>
              <h5 className="font-bold mb-6 uppercase tracking-widest text-xs text-slate-300">Quick Links</h5>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#about" className="hover:text-cyber-blue transition-colors">About IConCIS</a></li>
                <li><a href="#speakers" className="hover:text-cyber-blue transition-colors">Keynote Speakers</a></li>
                <li><a href="#cfp" className="hover:text-cyber-blue transition-colors">Call for Papers</a></li>
                <li><a href="#dates" className="hover:text-cyber-blue transition-colors">Important Dates</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6 uppercase tracking-widest text-xs text-slate-300">Contact</h5>
              <ul className="space-y-4 text-sm text-slate-500">
                <li className="flex items-center gap-2">
                  <Mail size={16} className="text-cyber-blue" /> info@iconcis.org
                </li>
                <li className="flex items-center gap-2">
                  <Globe size={16} className="text-cyber-blue" /> www.iconcis.org
                </li>
                <li className="mt-6">
                  <p className="text-xs font-bold text-slate-400 mb-2">Secretariat:</p>
                  <p className="text-xs">Politeknik Siber dan Sandi Negara, Bogor, Indonesia</p>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-600">
              © 2026 IConCIS. All rights reserved. Technically co-sponsored by IEEE Indonesia Section.
            </p>
            <div className="flex gap-8 text-[10px] text-slate-600 uppercase tracking-widest font-bold">
              <a href="#" className="hover:text-slate-400">Privacy Policy</a>
              <a href="#" className="hover:text-slate-400">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

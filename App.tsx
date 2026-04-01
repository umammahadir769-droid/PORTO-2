/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Linkedin, 
  ExternalLink, 
  Zap, 
  Settings, 
  Cpu, 
  GraduationCap, 
  ChevronRight,
  X,
  Menu
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Project, SkillCategory } from './types';

// ==========================================
// DATA PROYEK (UBAH DI SINI)
// ==========================================
const projects: Project[] = [
  {
    id: '1',
    title: 'DRUM-TYPE CHICKEN ROASTER',
    category: 'Mechanical Design & Fabrication',
    description: 'Alat pemanggang ayam berbasis yang menggunakan sistem putar.',
    role: ['Desain mekanik', 'Fabrikasi & perakitan', 'Analisis sistem'],
    tools: ['CAD', 'Welding', 'Mechanical Tools'],
    image: 'https://picsum.photos/seed/roaster/800/600',
    details: 'Proyek ini melibatkan perancangan struktur mekanik drum yang dapat berputar secara konstan untuk memastikan kematangan ayam yang merata. Menggunakan motor AC dengan gearbox untuk reduksi kecepatan.',
    liveUrl: 'https://drive.google.com/file/d/YOUR_FILE_ID/view', // Link Google Drive
    result: 'Alat berfungsi dengan baik, kapasitas 10 ekor ayam per putaran.'
  },
  {
    id: '2',
    title: 'ELECTRICAL CONTROL PANEL WIRING',
    category: 'Motor Control System',
    description: 'Pembuatan dan pengkabelan panel kontrol untuk sistem motor.',
    role: ['Perancangan diagram', 'Wiring komponen', 'Pengujian panel'],
    tools: ['Kontaktor', 'Relay', 'MCB', 'Multimeter'],
    image: 'https://picsum.photos/seed/panel/800/600',
    details: 'Wiring panel kontrol industri menggunakan standar internasional. Mencakup sistem proteksi beban lebih dan kontrol start-stop manual maupun otomatis.',
    liveUrl: 'https://drive.google.com/file/d/YOUR_FILE_ID/view', // Link Google Drive
    result: 'Panel lulus uji beban dan proteksi sesuai standar K3.'
  },
  {
    id: '3',
    title: 'PLC PROGRAMMING PROJECT',
    category: 'Omron PLC - CX-Programmer',
    description: 'Program kontrol otomatis menggunakan ladder diagram.',
    role: ['Start/Stop motor', 'Timer & counter', 'Interlock system'],
    tools: ['CX-Programmer', 'PLC Omron'],
    image: 'https://picsum.photos/seed/plc/800/600',
    details: 'Implementasi logika kontrol sekuensial pada PLC Omron. Mengoptimalkan proses produksi dengan meminimalkan intervensi manusia dan meningkatkan keamanan sistem.',
    liveUrl: 'https://drive.google.com/file/d/YOUR_FILE_ID/view', // Link Google Drive
    result: 'Sistem otomatisasi berjalan 100% sesuai alur logika CX-Programmer.'
  },
  {
    id: '4',
    title: 'PLC COMPETITION DOCUMENTATION',
    category: 'Qualification Round',
    description: 'Dokumentasi kegiatan penyisihan lomba PLC menggunakan CX-Programmer & CX-Designer.',
    role: ['Ladder diagram', 'Desain HMI (CX-Designer)', 'Foto kegiatan lomba'],
    tools: ['CX-Programmer', 'CX-Designer'],
    image: 'https://picsum.photos/seed/competition/800/600',
    details: 'Berpartisipasi dalam kompetisi PLC tingkat regional. Berhasil menyelesaikan tantangan pemrograman dalam waktu yang ditentukan dengan akurasi logika 100%.',
    liveUrl: 'https://drive.google.com/file/d/YOUR_FILE_ID/view', // Link Google Drive
    result: 'Berhasil lolos ke babak final dengan skor tertinggi di babak penyisihan.'
  }
];

const skillCategories: SkillCategory[] = [
  {
    title: 'ELECTRICAL & AUTOMATION',
    icon: 'zap',
    skills: ['Electrical Control Wiring', 'Motor Control Systems', 'Basic PLC Programming']
  },
  {
    title: 'MECHANICAL',
    icon: 'settings',
    skills: ['3D CAD Modeling', 'Mechanical Fabrication', 'Technical Drawing']
  },
  {
    title: 'TECHNICAL KNOWLEDGE',
    icon: 'cpu',
    skills: ['Basic Electronics', 'Sensors & Actuators', 'Industrial Control Systems']
  }
];

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
    setShowAllProjects(false);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans selection:bg-blue-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A192F] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tighter">PORTOFOLIO</div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-sm font-medium uppercase tracking-widest">
            {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item)}
                className="hover:text-blue-400 transition-colors cursor-pointer"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden bg-[#0A192F] border-t border-white/10 px-6 py-8 flex flex-col space-y-6"
            >
              {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                <button 
                  key={item} 
                  onClick={() => scrollToSection(item)}
                  className="text-left text-lg font-medium uppercase tracking-widest hover:text-blue-400"
                >
                  {item}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 bg-[#0A192F] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4">UMAM MAHADHIR AL HAROMAIN</h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-blue-400 mb-6 uppercase tracking-wide">
              MECHATRONICS STUDENT
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-lg leading-relaxed">
              ELECTRICAL CONTROL SYSTEMS | PLC FUNDAMENTALS | 3D CAD DESIGN
            </p>
            <p className="text-gray-400 mb-10 max-w-md">
              Mechatronics student from SMK Nurul Barqi Semarang with interest in industrial automation, electrical control, and mechanical design.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => scrollToSection('projects')}
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded transition-all transform hover:scale-105 uppercase tracking-wider text-sm"
              >
                View Projects
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 border-2 border-white hover:bg-white hover:text-[#0A192F] text-white font-bold rounded transition-all transform hover:scale-105 uppercase tracking-wider text-sm"
              >
                Contact Me
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            <div className="w-full aspect-[4/5] bg-gray-800 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
              <img 
                src="https://picsum.photos/seed/umam-hero/800/1000" 
                alt="Umam Profile" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-600 rounded-full blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden shadow-xl"
            >
              <img 
                src="https://picsum.photos/seed/about-work/800/600" 
                alt="Umam Working" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-4xl font-bold mb-8 flex items-center gap-4">
                <span className="w-12 h-1 bg-blue-600"></span>
                ABOUT ME
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                I am a Mechatronics student from SMK Nurul Barqi Semarang with hands-on experience in electrical wiring, motor control systems, and basic PLC programming.
              </p>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                I enjoy working on engineering projects that combine mechanical design and electrical control systems.
              </p>
              
              <div className="bg-[#F8F9FA] p-8 rounded-2xl border-l-4 border-blue-600">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                    <GraduationCap size={32} />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">Education</h3>
                    <p className="text-xl font-bold text-[#0A192F]">SMK NURUL BARQI SEMARANG</p>
                    <p className="text-gray-500">Mechatronics Engineering</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-[#0A192F] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-16 text-center tracking-tight"
          >
            SKILLS
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, idx) => (
              <motion.div 
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all group"
              >
                <div className="mb-6 p-4 bg-blue-600/20 text-blue-400 rounded-xl w-fit group-hover:scale-110 transition-transform">
                  {category.icon === 'zap' && <Zap size={28} />}
                  {category.icon === 'settings' && <Settings size={28} />}
                  {category.icon === 'cpu' && <Cpu size={28} />}
                </div>
                <h3 className="text-lg font-bold mb-6 tracking-wide text-blue-400">{category.title}</h3>
                <ul className="space-y-4">
                  {category.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-3 text-gray-300">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-4 tracking-tight">PROJECTS</h2>
              <p className="text-gray-500 max-w-md">Highlighting my key works in mechatronics, from mechanical design to automation.</p>
            </motion.div>
            <motion.button 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onClick={() => setShowAllProjects(!showAllProjects)}
              className="flex items-center gap-2 text-blue-600 font-bold hover:gap-4 transition-all uppercase tracking-widest text-sm"
            >
              {showAllProjects ? 'Show Less' : 'View All Projects'} <ChevronRight size={20} className={showAllProjects ? 'rotate-90 transition-transform' : 'transition-transform'} />
            </motion.button>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {(showAllProjects ? projects : projects.slice(0, 1)).map((project, idx) => (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-6 shadow-lg">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 gap-2">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                      }}
                      className="text-white text-xs font-bold uppercase tracking-widest bg-blue-600 px-3 py-2 rounded text-center hover:bg-blue-700 transition-colors"
                    >
                      View Details
                    </button>
                    {project.liveUrl && (
                      <a 
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-white text-xs font-bold uppercase tracking-widest bg-white/20 backdrop-blur-md px-3 py-2 rounded text-center hover:bg-white/30 transition-colors flex items-center justify-center gap-2"
                      >
                        View Live <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
                <h3 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-2">{project.title}</h3>
                <p className="text-gray-500 text-sm font-medium">{project.category}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-[#0A192F] text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-8 tracking-tight">CONTACT</h2>
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
              Feel free to contact me for collaboration or job opportunities!
              <br />
              <span className="italic text-blue-400 mt-4 block">"Feel free to contact me for collaboration or job opportunities."</span>
            </p>
            
            <div className="flex flex-col md:flex-row justify-center gap-8 mb-16">
              <a 
                href="mailto:umam@example.com" 
                className="flex items-center justify-center gap-4 p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group"
              >
                <div className="p-3 bg-blue-600 text-white rounded-xl group-hover:scale-110 transition-transform">
                  <Mail size={24} />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Email Me</p>
                  <p className="text-lg font-bold">umam@example.com</p>
                </div>
              </a>
              
              <a 
                href="https://linkedin.com/in/umam-mechatronics" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-4 p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group"
              >
                <div className="p-3 bg-blue-600 text-white rounded-xl group-hover:scale-110 transition-transform">
                  <Linkedin size={24} />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">LinkedIn</p>
                  <p className="text-lg font-bold">linkedin.com/in/umam-mechatronics</p>
                </div>
              </a>
            </div>
            
            <div className="pt-12 border-t border-white/10 text-gray-500 text-sm uppercase tracking-widest">
              &copy; {new Date().getFullYear()} UMAM Portfolio. All Rights Reserved.
            </div>
          </motion.div>
        </div>
      </section>

      {/* All Projects Modal removed, now using toggle in section */}

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64 md:h-96">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-6 right-6 p-2 bg-black/50 text-white rounded-full hover:bg-black transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="p-8 md:p-12">
                <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-10">
                  <div>
                    <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">{selectedProject.category}</h3>
                    <h2 className="text-3xl md:text-4xl font-bold text-[#0A192F]">{selectedProject.title}</h2>
                  </div>
                  <div className="flex gap-2">
                    {selectedProject.tools.map(tool => (
                      <span key={tool} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-full uppercase tracking-wider">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="grid md:grid-cols-3 gap-12">
                  <div className="md:col-span-2">
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Description</h4>
                    <p className="text-lg text-gray-600 leading-relaxed mb-8">{selectedProject.details}</p>
                    
                    {selectedProject.result && (
                      <>
                        <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Result / Features</h4>
                        <p className="text-lg text-gray-600 leading-relaxed mb-8 italic border-l-4 border-blue-600 pl-4">{selectedProject.result}</p>
                      </>
                    )}
                    
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Key Roles</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {selectedProject.role.map((r, i) => (
                        <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-[#F8F9FA] p-8 rounded-2xl h-fit">
                    <h4 className="text-sm font-bold text-[#0A192F] uppercase tracking-widest mb-6">Project Info</h4>
                    <div className="space-y-6">
                      <div>
                        <p className="text-xs text-gray-400 uppercase font-bold mb-1">Status</p>
                        <p className="font-bold text-gray-700">Completed</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 uppercase font-bold mb-1">Type</p>
                        <p className="font-bold text-gray-700">Academic Project</p>
                      </div>
                      {selectedProject.liveUrl && (
                        <a 
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-4 bg-[#0A192F] text-white font-bold rounded-xl hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
                        >
                          View Live <ExternalLink size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

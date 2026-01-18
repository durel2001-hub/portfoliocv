import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Shield, Download, Github, Mail, Phone, ExternalLink, ChevronDown, Linkedin } from 'lucide-react';

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: "Quality Management System (QMSSOFT)",
      description: "Enterprise-grade QMS for compliance tracking, document management, and organizational standards with ISO 27001 integration.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      category: "Enterprise",
      icon: Shield,
      github: "https://github.com/durel2001-hub/QMSSOFT",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Automation Pro Platform",
      description: "Intelligent automation solution streamlining business processes and reducing manual workflows by 60%.",
      tech: ["HTML", "CSS", "JavaScript"],
      category: "Enterprise",
      icon: Code,
      github: "https://github.com/durel2001-hub/automation-pro",
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Payroll Management System",
      description: "Python-based payroll processing with automated calculations, tax deductions, and comprehensive reporting.",
      tech: ["Python", "Database"],
      category: "Enterprise",
      icon: Database,
      github: "https://github.com/durel2001-hub/payroll",
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "House Price Prediction Model",
      description: "Machine learning application using regression algorithms to predict real estate prices with 89% accuracy.",
      tech: ["Python", "ML", "Jupyter"],
      category: "Data Science",
      icon: Database,
      github: "https://github.com/durel2001-hub/housepriceprediction",
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Heart Disease Risk Prediction",
      description: "Healthcare analytics project predicting cardiovascular disease risk using patient health metrics.",
      tech: ["Python", "ML", "Jupyter"],
      category: "Data Science",
      icon: Database,
      github: "https://github.com/durel2001-hub/heart",
      color: "from-red-500 to-rose-500"
    },
    {
      title: "ESG Automation Suite",
      description: "Platform for tracking sustainability metrics and generating ESG compliance reports automatically.",
      tech: ["CSS", "JavaScript"],
      category: "Enterprise",
      icon: Shield,
      github: "https://github.com/durel2001-hub/esgautomation",
      color: "from-teal-500 to-green-500"
    },
    {
      title: "Airport Security Management",
      description: "Comprehensive security platform for aviation facilities with access control and incident reporting.",
      tech: ["HTML", "CSS", "JavaScript"],
      category: "Security",
      icon: Shield,
      github: "https://github.com/durel2001-hub/airportsecurity",
      color: "from-indigo-500 to-blue-500"
    },
    {
      title: "M-Pesa Daraja API Integration",
      description: "Mobile payment system leveraging Safaricom's API for seamless transaction processing.",
      tech: ["PHP", "API"],
      category: "Integration",
      icon: Code,
      github: "https://github.com/durel2001-hub/DARAJAAPI",
      color: "from-yellow-500 to-orange-500"
    }
  ];

  const skills = {
    "Development": ["Python", "JavaScript", "PHP", "C/C++", "Java", "SQL"],
    "Web Tech": ["HTML5", "CSS3", "React", "RESTful APIs"],
    "Data Science": ["Machine Learning", "Tableau", "Power BI", "Excel"],
    "Compliance": ["ISO 27001", "ISO 42001", "SOC 2", "ISO 9001"],
    "Tools": ["Git", "Linux", "AutoCAD", "Photoshop"]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-slate-950/80 backdrop-blur-lg shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          >
            DUREL OGALO
          </motion.div>
          <div className="flex gap-6 items-center">
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
           <motion.a
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  href="/Durel_Ogalo_CV_Professional.pdf"
  download="Durel_Ogalo_CV_Professional.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-2 rounded-full flex items-center gap-2 hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
>
  <Download size={18} />
  Download CV
</motion.a>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent"
            >
              Software Developer
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-3xl mb-8 text-slate-300"
            >
              Data Scientist | ISO Compliance Specialist
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed"
            >
              Crafting scalable software solutions, machine learning models, and enterprise 
              compliance systems for defense, healthcare, and finance industries.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex gap-6 justify-center flex-wrap"
            >
              <motion.a
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                href="https://github.com/durel2001-hub"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-800 hover:bg-slate-700 px-8 py-4 rounded-full flex items-center gap-3 transition-all hover:shadow-lg hover:shadow-cyan-500/20"
              >
                <Github size={24} />
                View GitHub
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.linkedin.com/in/durel-ogalo-aa76651b5"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-blue-600 to-blue-500 px-8 py-4 rounded-full flex items-center gap-3 hover:shadow-lg hover:shadow-blue-500/50 transition-all"
              >
                <Linkedin size={24} />
                LinkedIn
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                href="mailto:ogalodurel@gmail.com"
                className="bg-gradient-to-r from-cyan-500 to-blue-500 px-8 py-4 rounded-full flex items-center gap-3 hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
              >
                <Mail size={24} />
                Get in Touch
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown size={32} className="text-cyan-400" />
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          >
            Featured Projects
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden"
              >
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${project.color}`}>
                      <project.icon size={24} className="text-white" />
                    </div>
                    <span className="text-xs bg-slate-800 px-3 py-1 rounded-full text-slate-400">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs bg-slate-800/50 px-3 py-1 rounded-full text-cyan-400 border border-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <motion.a
                    whileHover={{ x: 5 }}
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    View Project <ExternalLink size={16} />
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          >
            Technical Expertise
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, items], index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-800 hover:border-cyan-500/50 transition-all"
              >
                <h3 className="text-2xl font-bold mb-4 text-cyan-400">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + i * 0.05 }}
                      whileHover={{ scale: 1.1 }}
                      className="bg-slate-800 px-4 py-2 rounded-lg text-sm hover:bg-cyan-500/20 hover:text-cyan-400 transition-all cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          >
            Experience
          </motion.h2>

          <div className="space-y-8">
            {[
              {
                title: "IT Consultant",
                company: "Millennium Management Consultants Ltd",
                period: "March 2024 - Present",
                description: "Leading ISO 27001, ISO 42001, and SOC 2 implementations. Developed enterprise solutions including QMSSOFT and ESG automation platforms."
              },
              {
                title: "Training Consultant",
                company: "Kenya Defence Forces",
                period: "June 2023 - July 2023",
                description: "Delivered Advanced Excel and QuickBooks Accounting training to military personnel, creating customized materials for administrative requirements."
              },
              {
                title: "ICT Instructor & Consultant",
                company: "K.I.D.S Technical College",
                period: "May 2022 - March 2025",
                description: "Instructed programming and networking courses. Improved system uptime by 35% through proactive maintenance and support."
              }
            ].map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative pl-8 border-l-2 border-cyan-500/30 hover:border-cyan-500 transition-all"
              >
                <div className="absolute left-0 top-0 w-4 h-4 bg-cyan-500 rounded-full -translate-x-[9px]"></div>
                <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-slate-800 hover:border-cyan-500/50 transition-all">
                  <h3 className="text-xl font-bold text-cyan-400 mb-1">{exp.title}</h3>
                  <p className="text-slate-300 mb-2">{exp.company}</p>
                  <p className="text-sm text-slate-500 mb-3">{exp.period}</p>
                  <p className="text-slate-400">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-slate-900/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
          >
            Let's Build Something Amazing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-400 mb-12"
          >
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <motion.a
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:ogalodurel@gmail.com"
              className="bg-slate-900 hover:bg-slate-800 px-8 py-4 rounded-full flex items-center gap-3 transition-all border border-slate-700 hover:border-cyan-500/50"
            >
              <Mail size={24} className="text-cyan-400" />
              <span>ogalodurel@gmail.com</span>
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              href="tel:+254708155849"
              className="bg-slate-900 hover:bg-slate-800 px-8 py-4 rounded-full flex items-center gap-3 transition-all border border-slate-700 hover:border-cyan-500/50"
            >
              <Phone size={24} className="text-cyan-400" />
              <span>+254 708 155 849</span>
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              href="https://www.linkedin.com/in/durel-ogalo-aa76651b5"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900 hover:bg-slate-800 px-8 py-4 rounded-full flex items-center gap-3 transition-all border border-slate-700 hover:border-blue-500/50"
            >
              <Linkedin size={24} className="text-blue-400" />
              <span>LinkedIn Profile</span>
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/durel2001-hub"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-cyan-500 to-blue-500 px-8 py-4 rounded-full flex items-center gap-3 hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
            >
              <Github size={24} />
              <span>GitHub Portfolio</span>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto text-center text-slate-500">
          <p>© 2026 Durel Odhiambo Ogalo. Building the future, one line of code at a time.</p>
        </div>
      </footer>
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Shield, Code, Zap, ChevronDown, Terminal, Lock, Cpu, Twitter } from 'lucide-react';
import MyImage from './asset/image 1.jpeg'
import FarmKonnect from './asset/image 2.png'
import LearnBase from './asset/image 3.png'
import ThriveWell from './asset/image 4.png'
import GrowFund from './asset/image-5.png'

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'publications', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const skills = {
    frontend: ['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'Responsive Design'],
    backend: ['Node.js', 'Express.js', 'Python', 'RESTful APIs'],
    database: ['MongoDB', 'mySQL', 'PostgreSQL'],
    security: ['Penetration Testing', 'Risk Assessment', 'Incident Response', 'ISO 27001', 'NIST', 'GDPR','Security Audit and Compliance'],
    tools: ['Git', 'VS code', 'Cursor AI', 'Nmap', 'Metasploit','Nessus','Wireshark', 'Splunk', 'MongoDB Compass', 'Postman', 'mySQL Workbench','ZAP', 'Snort']
  };

  const experiences = [
    {
      title: 'Freelance Full-Stack Developer',
      company: 'Lagos, Nigeria',
      period: 'Apr 2025 – Present',
      highlights: [
        'Engineered secure and scalable full-stack solutions using MERN stack',
        'Developed robust RESTful APIs with security best practices',
        'Led client engagements from consultation to post-launch support'
      ]
    },
    {
      title: 'Cybersecurity Specialist',
      company: 'TechUnlock, Lagos',
      period: 'Jan 2024 – Feb 2025',
      highlights: [
        'Led end-to-end incident response efforts',
        'Boosted proactive threat detection by 25%',
        'Reduced security incidents by 20%'
      ]
    },
    {
      title: 'Cybersecurity Analyst Intern',
      company: 'Ingryd, Lagos',
      period: 'Aug 2023 – Dec 2023',
      highlights: [
        'Conducted comprehensive vulnerability assessments',
        'Implemented multi-factor authentication (MFA)',
        'Performed security audits for ISO 27001, NIST, GDPR compliance'
      ]
    }
  ];

  const projects = [
    {
      name: 'Farm Konnect',
      category: 'Agritech Platform',
      description: 'Mobile-friendly platform connecting landowners and farmers with real-time messaging',
      tech: ['MERN Stack', 'JWT', 'bcrypt', 'WebSocket'],
      security: ['JWT Authentication', 'Password Hashing', 'CORS', 'Rate Limiting'],
      link: 'https://farm-konnect-three.vercel.app',
      github: 'https://github.com/Omomayorwah/Farm-Konnect.git',
      url: FarmKonnect
    },
    {
      name: 'ThriveWell',
      category: 'Wellness Web App',
      description: 'Holistic wellness platform for tracking mental, physical, and emotional health',
      tech: ['React', 'Node.js', 'MongoDB'],
      features: ['Mood Tracking', 'Progress Analytics', 'Community Support', 'Personalized Plans'],
      link: 'https://thrive-well-sigma.vercel.app',
      github: 'https://github.com/Omomayorwah/ThriveWell.git',
      url: ThriveWell
    },
    {
      name: 'LearnBase Nigeria',
      category: 'Edutech MVP',
      description: 'Multi-language learning platform with offline USSD functionality',
      tech: ['Node.js', 'React', 'MongoDB'],
      features: ['5 Nigerian Languages', 'Dark/Light Mode', 'Email Notifications', 'USSD Integration'],
      link: 'https://learrnbase.netlify.app/',
      github: 'https://github.com/Omomayorwah/LearnBase.git',
      url: LearnBase
    },
    {
      name: 'GrowFund',
      category: 'Fintech MVP',
      description: 'Secure financial platform for small business savings and loans',
      tech: ['Express.js', 'PostgreSQL', 'JWT'],
      security: ['Input Validation', 'Security Headers', 'Token Authentication'],
      link: 'https://grow-fund.netlify.app',
      github: 'https://github.com/Omomayorwah/GrowFund.git',
      url: GrowFund
    }
  ];

  const publications = [
    {
      title: 'An Internal Security Audit',
      type: 'Security Assessment',
      description: 'Comprehensive internal security audit of Botium Toys assessing administrative, technical, and physical controls with focus on GDPR and PCI DSS compliance',
      date: 'TechUnlock',
      topics: ['Risk Assessment', 'Compliance Frameworks', 'Security Controls', 'Remediation Planning'],
      link: 'https://docs.google.com/document/d/1NMJ8Nhc74Q3yGNXcxme4_Lvna1JkzyVSB4bbM1zIn-E/edit?usp=drive_link',
      icon: Shield
    },
    {
      title: 'Understanding The Zero Trust Model',
      type: 'Research Paper',
      description: 'Strategic framework analysis exploring Zero Trust principles, implementation stages, and organizational benefits in modern cybersecurity',
      date: 'TechUnlock',
      topics: ['Zero Trust Architecture', 'Network Security', 'Identity Management', 'NIST SP 800-207'],
      link: 'https://docs.google.com/document/d/1CLW0n6jeoHEXwLQGom81F4MMXYZOnjITQz32maZasEk/edit?usp=drive_link',
      icon: Lock
    },
    {
      title: 'Web Application Vulnerability Assessment',
      type: 'Penetration Test Report',
      description: 'Detailed ZAP scan analysis identifying critical vulnerabilities including XSS, SQL injection, and security misconfigurations with remediation strategies',
      date: 'TechUnlock',
      topics: ['Web Security', 'OWASP', 'Vulnerability Testing', 'Security Headers'],
      link: 'https://docs.google.com/document/d/1NMwXZksV2G7TXF09O6P5y4ZXfggI9milZKGlAYo_zz4/edit?usp=drive_link',
      icon: Code
    },
    {
      title: 'Cybersecurity Standards: Comparative Analysis',
      type: 'Technical Documentation',
      description: 'Comprehensive analysis of global cybersecurity standards including ISO 27001, NIST, GDPR, PCI DSS, and their practical applications',
      date: 'TechUnlock',
      topics: ['ISO 27001', 'NIST Framework', 'GDPR', 'PCI DSS', 'Compliance'],
      link: 'https://docs.google.com/document/d/16pihYR6NsHVraE719PDorCUkYlmIKpunkWRmL9Sg8Qg/edit?usp=drive_link',
      icon: Shield
    },
    {
      title: 'System Penetration Test Report',
      type: 'Technical Assessment',
      description: 'Internal penetration test demonstrating exploitation of Windows 7 workstation vulnerabilities including credential recovery and hash dumping',
      date: 'Lab Environment',
      topics: ['Penetration Testing', 'MITRE ATT&CK', 'Metasploit', 'Post-Exploitation'],
      link: 'https://docs.google.com/document/d/1L6hVJL6chGeCPNsZK5ufhUwgm53euEaQyCsbtcNdI-M/edit?usp=drive_link',
      icon: Terminal
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Terminal className="w-8 h-8 text-purple-400" />
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Akintunde Ajayi
              </span>
            </div>

            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'skills', 'experience', 'projects', 'publications', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize transition-colors ${
                    activeSection === item ? 'text-purple-400' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-md">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['home', 'about', 'skills', 'experience', 'projects', 'publications', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-3 py-2 capitalize hover:bg-purple-900/50 rounded-md"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10" style={{marginTop:'5rem'}}>
          <div className="space-y-6 animate-fade-in">
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 p-1">
                  <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
                    <img 
                      src={MyImage}
                      alt="Akintunde Ajayi"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-green-500 rounded-full border-4 border-slate-900 flex items-center justify-center">
                  <span className="text-xs">✓</span>
                </div>
              </div>
            </div>

            <div className="flex justify-center space-x-4 mb-8">
              <div className="p-3 bg-purple-500/20 rounded-lg backdrop-blur-sm">
                <Code className="w-8 h-8 text-purple-400" />
              </div>
              <div className="p-3 bg-pink-500/20 rounded-lg backdrop-blur-sm">
                <Shield className="w-8 h-8 text-pink-400" />
              </div>
              <div className="p-3 bg-blue-500/20 rounded-lg backdrop-blur-sm">
                <Zap className="w-8 h-8 text-blue-400" />
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Full-Stack Developer
              </span>
            </h1>
            <p className="text-2xl md:text-3xl text-gray-300">
              & Cybersecurity Specialist
            </p>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Building secure, scalable applications while protecting digital infrastructure
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-8">
              <button
                onClick={() => scrollToSection('projects')}
                className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
              >
                View Projects
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-3 border-2 border-purple-400 rounded-lg font-semibold hover:bg-purple-400/10 transition-all"
              >
                Get In Touch
              </button>
            </div>

            <div className="flex justify-center space-x-6 pt-8">
              <a href="https://x.com/kintunde007?s=21" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors" title="X (Twitter)">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/in/akintunde-ajayi-950174188?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors" title="LinkedIn">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="https://github.com/Omomayorwah" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors" title="GitHub">
                <Github className="w-6 h-6" />
              </a>
              <a href="mailto:Kintunde2010@gmail.com" className="hover:text-purple-400 transition-colors" title="Email">
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          <button
            onClick={() => scrollToSection('about')}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce"
          >
            <ChevronDown className="w-8 h-8 text-purple-400" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                A results-driven Software Developer with over <span className="text-purple-400 font-semibold">5 years of experience</span> specializing in building secure, full-stack web applications.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                My unique combination of development expertise and cybersecurity knowledge allows me to create applications that are not only functional and scalable but also resilient against modern security threats.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                I integrate cybersecurity principles directly into the software development lifecycle, ensuring every application I build prioritizes data protection and user privacy.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-6">
                <div className="p-4 bg-purple-500/10 rounded-lg border border-purple-500/20">
                  <p className="text-3xl font-bold text-purple-400">5+</p>
                  <p className="text-gray-400">Years Experience</p>
                </div>
                <div className="p-4 bg-pink-500/10 rounded-lg border border-pink-500/20">
                  <p className="text-3xl font-bold text-pink-400">20+</p>
                  <p className="text-gray-400">Projects Completed</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-500/20 backdrop-blur-sm hover:transform hover:scale-105 transition-all">
                <Code className="w-12 h-12 text-purple-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Full-Stack Development</h3>
                <p className="text-gray-400">Building end-to-end web applications with modern technologies and best practices</p>
              </div>

              <div className="p-6 bg-gradient-to-br from-pink-500/10 to-blue-500/10 rounded-xl border border-pink-500/20 backdrop-blur-sm hover:transform hover:scale-105 transition-all">
                <Shield className="w-12 h-12 text-pink-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Cybersecurity Operations</h3>
                <p className="text-gray-400">Implementing security protocols, conducting audits, and managing incident response</p>
              </div>

              <div className="p-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-xl border border-blue-500/20 backdrop-blur-sm hover:transform hover:scale-105 transition-all">
                <Zap className="w-12 h-12 text-blue-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">AI Automation</h3>
                <p className="text-gray-400">Leveraging AI for workflow optimization and advanced prompt engineering</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Technical Skills
            </span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="p-6 bg-slate-800/50 rounded-xl border border-purple-500/20 backdrop-blur-sm hover:border-purple-500/50 transition-all hover:transform hover:scale-105">
                <h3 className="text-xl font-semibold mb-4 capitalize text-purple-400">
                  {category.replace(/([A-Z])/g, ' $1').trim()}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-purple-500/20 rounded-full text-sm border border-purple-500/30 hover:bg-purple-500/30 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl border border-purple-500/20 backdrop-blur-sm hover:border-purple-500/50 transition-all hover:transform hover:scale-[1.02]"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-semibold text-purple-400">{exp.title}</h3>
                    <p className="text-gray-400">{exp.company}</p>
                  </div>
                  <span className="text-pink-400 font-medium mt-2 md:mt-0">{exp.period}</span>
                </div>
                <ul className="space-y-2">
                  {exp.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-purple-400 mr-2">▹</span>
                      <span className="text-gray-300">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <p className="text-center text-gray-400 mb-12">Explore live applications showcasing secure, scalable solutions</p>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl border border-purple-500/20 backdrop-blur-sm hover:border-purple-500/50 transition-all hover:transform hover:scale-105 overflow-hidden"
              >
                <div className="relative h-64 bg-slate-800 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                  <img src={project.url} alt='project screenshot' className="w-full h-auto text-purple-400 mx-auto mb-2 absolute" />
                    <div className="text-center">
                      <Lock className="w-16 h-16 text-purple-400 mx-auto mb-2" />
                      <p className="text-gray-400 text-sm">Screenshot: {project.name}</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="flex space-x-4">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-purple-500 rounded-full hover:bg-purple-600 transition-colors"
                        title="View Live"
                      >
                        <ExternalLink className="w-6 h-6" />
                      </a>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-slate-700 rounded-full hover:bg-slate-600 transition-colors"
                        title="View Code"
                      >
                        <Github className="w-6 h-6" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-2xl font-semibold mb-1">{project.name}</h3>
                      <p className="text-pink-400 text-sm">{project.category}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-400 mb-4">{project.description}</p>

                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Technologies:</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span key={tech} className="px-2 py-1 bg-purple-500/20 rounded text-xs border border-purple-500/30">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {project.security && (
                      <div>
                        <p className="text-sm text-gray-500 mb-2">Security Features:</p>
                        <div className="flex flex-wrap gap-2">
                          {project.security.map((feature) => (
                            <span key={feature} className="px-2 py-1 bg-pink-500/20 rounded text-xs border border-pink-500/30">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {project.features && (
                      <div>
                        <p className="text-sm text-gray-500 mb-2">Key Features:</p>
                        <div className="flex flex-wrap gap-2">
                          {project.features.map((feature) => (
                            <span key={feature} className="px-2 py-1 bg-blue-500/20 rounded text-xs border border-blue-500/30">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex space-x-3">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-center hover:shadow-lg hover:shadow-purple-500/50 transition-all text-sm"
                    >
                      View Live
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 border border-purple-400 rounded-lg font-semibold hover:bg-purple-400/10 transition-all text-sm"
                      title="View Code"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section id="publications" className="py-20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Publications & Research
            </span>
          </h2>
          <p className="text-center text-gray-400 mb-12">Technical documentation and security research</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publications.map((pub, index) => {
              const IconComponent = pub.icon;
              return (
                <div
                  key={index}
                  className="group p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl border border-purple-500/20 backdrop-blur-sm hover:border-purple-500/50 transition-all hover:transform hover:scale-105"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-purple-500/20 rounded-lg">
                      <IconComponent className="w-6 h-6 text-purple-400" />
                    </div>
                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 hover:bg-purple-500/20 rounded-full transition-colors"
                      title="Read Document"
                    >
                      <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-purple-400" />
                    </a>
                  </div>

                  <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-purple-400 transition-colors">
                    {pub.title}
                  </h3>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-1 bg-pink-500/20 rounded text-xs border border-pink-500/30 text-pink-400">
                      {pub.type}
                    </span>
                    <span className="text-xs text-gray-500">{pub.date}</span>
                  </div>

                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    {pub.description}
                  </p>

                  <div>
                    <p className="text-xs text-gray-500 mb-2">Key Topics:</p>
                    <div className="flex flex-wrap gap-1">
                      {pub.topics.map((topic) => (
                        <span
                          key={topic}
                          className="px-2 py-1 bg-blue-500/20 rounded text-xs border border-blue-500/30 text-blue-400"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 block w-full px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold text-center hover:shadow-lg hover:shadow-purple-500/50 transition-all text-sm"
                  >
                    Read Document
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Let's Build Something Together
            </span>
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            I'm currently available for freelance projects and full-time opportunities.
            Whether you need a secure web application or cybersecurity consultation, let's connect!
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <a href="mailto:Kintunde2010@gmail.com" className="p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-500/20 hover:border-purple-500/50 transition-all hover:transform hover:scale-105">
              <Mail className="w-8 h-8 text-purple-400 mx-auto mb-3" />
              <p className="text-sm text-gray-400 mb-1">Email</p>
              <p className="text-white hover:text-purple-400 transition-colors break-all">
                Kintunde2010@gmail.com
              </p>
            </a>

            <a href="https://www.linkedin.com/in/akintunde-ajayi-950174188?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank" rel="noopener noreferrer" className="p-6 bg-gradient-to-br from-pink-500/10 to-blue-500/10 rounded-xl border border-pink-500/20 hover:border-pink-500/50 transition-all hover:transform hover:scale-105">
              <Linkedin className="w-8 h-8 text-pink-400 mx-auto mb-3" />
              <p className="text-sm text-gray-400 mb-1">LinkedIn</p>
              <p className="text-white hover:text-pink-400 transition-colors">
                Connect with me
              </p>
            </a>

            <a href="https://github.com/Omomayorwah" target="_blank" rel="noopener noreferrer" className="p-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-xl border border-blue-500/20 hover:border-blue-500/50 transition-all hover:transform hover:scale-105">
              <Github className="w-8 h-8 text-blue-400 mx-auto mb-3" />
              <p className="text-sm text-gray-400 mb-1">GitHub</p>
              <p className="text-white hover:text-blue-400 transition-colors">
                View my work
              </p>
            </a>
          </div>

          <div className="p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl border border-purple-500/20 backdrop-blur-sm">
            <p className="text-gray-400 mb-2">Location</p>
            <p className="text-xl font-semibold">Lagos, Nigeria</p>
            <p className="text-purple-400 mt-2">Phone: +234 813 692 0873</p>
            <p className="text-gray-400 mt-4">Available for remote work worldwide</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2025 Akintunde Ajayi. Built with React & Tailwind CSS
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Designed for security, built for performance
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
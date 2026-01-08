import React, { useEffect, useState } from 'react';
import { Menu, X, Linkedin, Mail, Code, Award, BookOpen, Target, Globe, Sun, Moon } from 'lucide-react';
import heroImage from '../image2.jpg';
import profilePhoto from '../intro.jpg';
import sh1 from '../sh1.png';
import sh2 from '../sh2.png';
import sh3 from '../sh3.png';
import es1 from '../es1.png';
import es2 from '../es2.png';
import es3 from '../es3.png';
import es4 from '../es4.png';
import es5 from '../es5.png';
import es6 from '../es6.png';
import es7 from '../es7.png';
import ai1 from '../ai1.png';
import ai2 from '../ai2.png';
import ai3 from '../ai3.png';
import ai4 from '../ai4.png';
import './App.css';

const frontendSkills = ['React', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive UI', 'Accessibility', 'Vite'];
const backendSkills = ['Node.js', 'Express', 'Python', 'REST APIs', 'Authentication', 'MQTT', 'WebSockets'];
const databaseSkills = ['MongoDB', 'PostgreSQL', 'MySQL', 'SQL', 'Redis', 'Prisma'];
const toolsSkills = ['Git', 'GitHub', 'CI/CD (GitHub Actions)', 'Docker (basic)', 'Postman', 'Figma', 'Jira'];
const softSkills = ['Communication', 'Leadership', 'Problem Solving', 'Collaboration', 'Adaptability', 'Time Management', 'Critical Thinking', 'Presentation Skills', 'Mentoring'];
const coursework = ['Web Technologies', 'Data Structures & Algorithms', 'Database Management Systems', 'Operating Systems', 'Computer Networks', 'Software Engineering', 'Cloud Fundamentals', 'AI Fundamentals'];
const certifications = ['Python Programming', 'Data Analysis', 'Power BI', 'SQL Server', 'IoT Management', 'Product-a-thon IoT 3.0'];
const languages = ['Telugu', 'English', 'Hindi'];
const skillCategories = [
  {
    title: 'Frontend',
    accentClass: 'hover:border-blue-500 hover:shadow-blue-500/20',
    pillClass: 'hover:from-blue-500 hover:to-cyan-500',
    icon: <Code size={24} className="transition-transform duration-300 hover:rotate-12 animate-float" />,
    skills: frontendSkills,
  },
  {
    title: 'Backend',
    accentClass: 'hover:border-emerald-500 hover:shadow-emerald-500/20',
    pillClass: 'hover:from-emerald-500 hover:to-green-500',
    icon: <Code size={24} className="transition-transform duration-300 hover:rotate-12 animate-float" />,
    skills: backendSkills,
  },
  {
    title: 'Databases & Cloud',
    accentClass: 'hover:border-cyan-500 hover:shadow-cyan-500/20',
    pillClass: 'hover:from-cyan-500 hover:to-sky-500',
    icon: <Globe size={24} className="transition-transform duration-300 hover:rotate-12 animate-float" />,
    skills: databaseSkills,
  },
  {
    title: 'Tools & Design',
    accentClass: 'hover:border-purple-500 hover:shadow-purple-500/20',
    pillClass: 'hover:from-purple-500 hover:to-pink-500',
    icon: <Target size={24} className="transition-transform duration-300 hover:rotate-12 animate-float" />,
    skills: toolsSkills,
  },
];
const projects = [
  {
    title: 'Automated Home Control System',
    description: 'Real-time monitoring and control system with integration of various IoT sensors and user-friendly web interface. Built using Cisco Packet Tracer for network simulation.',
    stack: ['IoT', 'Arduino', 'Raspberry Pi', 'Python', 'React', 'Cisco Packet Tracer'],
    images: [sh1, sh2, sh3],
  },
  {
    title: 'Educational Management System',
    description: 'QR code-based student attendance system with real-time tracking, admin dashboard, and automated attendance reports.',
    stack: ['React', 'Node.js', 'QR Code Scanner', 'MongoDB'],
    images: [es1, es2, es3, es4, es5, es6, es7],
  },
  {
    title: 'DocAI – AI Chatbot Assistant',
    description: 'Intelligent document-based chatbot similar to ChatGPT with natural language processing for query understanding, context-aware responses, and document analysis capabilities.',
    stack: ['Python', 'Machine Learning', 'NLP', 'React'],
    images: [ai1, ai2, ai3, ai4],
  },
];

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [scrollProgress, setScrollProgress] = useState(0);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') {
      setTheme(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const scrolled = total > 0 ? (doc.scrollTop / total) * 100 : 0;
      setScrollProgress(scrolled);
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen text-gray-100 bg-gray-900 app-shell">
      {/* 3D Animated Background Elements */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="shape-3d shape-1"></div>
        <div className="shape-3d shape-2"></div>
        <div className="shape-3d shape-3"></div>
        <div className="orbit-container">
          <div className="orbit-item orbit-1"></div>
          <div className="orbit-item orbit-2"></div>
          <div className="orbit-item orbit-3"></div>
        </div>
      </div>
      <div className="animated-bg" aria-hidden="true" />
      <div className="progress-track" aria-hidden="true">
        <div className="progress-bar" style={{ width: `${scrollProgress}%` }}></div>
      </div>
      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full bg-gray-800 border-b border-gray-700 shadow-lg backdrop-blur-sm bg-opacity-95">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-blue-400 transition-transform duration-300 cursor-pointer hover:scale-110">AAS</h1>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden space-x-8 md:flex">
              <button onClick={() => scrollToSection('home')} className="relative transition-all duration-300 hover:text-blue-400 hover:scale-110 group">
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button onClick={() => scrollToSection('about')} className="relative transition-all duration-300 hover:text-blue-400 hover:scale-110 group">
                About
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button onClick={() => scrollToSection('skills')} className="relative transition-all duration-300 hover:text-blue-400 hover:scale-110 group">
                Skills
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button onClick={() => scrollToSection('education')} className="relative transition-all duration-300 hover:text-blue-400 hover:scale-110 group">
                Education
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button onClick={() => scrollToSection('contact')} className="relative transition-all duration-300 hover:text-blue-400 hover:scale-110 group">
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
              </button>
            </div>

            <div className="items-center hidden gap-3 md:flex">
              <button onClick={toggleTheme} className="flex items-center gap-2 p-2 transition-all duration-300 bg-gray-900 border border-gray-700 rounded-full hover:border-blue-500 hover:bg-gray-800">
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                <span className="hidden text-sm lg:inline">{theme === 'dark' ? 'Light' : 'Dark'} mode</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={toggleMenu} className="text-gray-300 transition-all duration-300 hover:text-white hover:scale-110 hover:rotate-90">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="bg-gray-800 border-t border-gray-700 md:hidden animate-slideDown">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button onClick={() => scrollToSection('home')} className="block w-full px-3 py-2 text-left transition-all duration-300 rounded hover:bg-gray-700 hover:translate-x-2 hover:text-blue-400">Home</button>
              <button onClick={() => scrollToSection('about')} className="block w-full px-3 py-2 text-left transition-all duration-300 rounded hover:bg-gray-700 hover:translate-x-2 hover:text-blue-400">About</button>
              <button onClick={() => scrollToSection('skills')} className="block w-full px-3 py-2 text-left transition-all duration-300 rounded hover:bg-gray-700 hover:translate-x-2 hover:text-blue-400">Skills</button>
              <button onClick={() => scrollToSection('education')} className="block w-full px-3 py-2 text-left transition-all duration-300 rounded hover:bg-gray-700 hover:translate-x-2 hover:text-blue-400">Education</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full px-3 py-2 text-left transition-all duration-300 rounded hover:bg-gray-700 hover:translate-x-2 hover:text-blue-400">Contact</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="px-4 pt-24 pb-16 sm:px-6 lg:px-8 gradient-bg">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-[340px,1fr] gap-10 items-center">
            <div className="flex justify-center lg:justify-start">
              <PhotoCard imageSrc={profilePhoto} />
            </div>
            <div className="text-center lg:text-left">
              <h1 className="mb-4 text-4xl font-bold sm:text-5xl lg:text-6xl animate-fadeIn">
                <span className="inline-block text-blue-400 transition-colors duration-300 cursor-pointer hover:text-blue-300 hover:scale-105">Akella Atchayya Sastry</span>
              </h1>
              <p className="mb-6 text-xl text-gray-300 sm:text-2xl animate-fadeIn animate-pulse-slow" style={{animationDelay: '0.2s'}}>Computer Science Engineering Student</p>
              <p className="max-w-3xl mx-auto mb-8 text-lg text-gray-400 animate-fadeIn lg:mx-0" style={{animationDelay: '0.4s'}}>
                B-Tech student at Geethanjali College of Engineering and Technology with a passion for coding, problem-solving, and innovative solutions
              </p>
              <div className="flex flex-wrap justify-center gap-3 mb-8 lg:justify-start sm:gap-4 animate-fadeIn" style={{animationDelay: '0.6s'}}>
                <a href="mailto:akellachakry@gmail.com" className="group relative bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-300 flex items-center gap-2 transform hover:scale-105 sm:hover:scale-110 active:scale-95 hover:shadow-2xl hover:shadow-blue-500/50 overflow-hidden text-sm sm:text-base hover:-translate-y-1">
                  <span className="absolute inset-0 transition-opacity duration-300 bg-white opacity-0 group-hover:opacity-20"></span>
                  <Mail size={16} className="sm:w-[18px] sm:h-[18px] group-hover:rotate-12 transition-transform duration-300" />
                  <span className="relative font-medium">Get In Touch</span>
                </a>
                <a href="https://www.linkedin.com/in/a-atchayya-sastry-481484291" target="_blank" rel="noopener noreferrer" className="group relative bg-gradient-to-r from-gray-700 to-gray-800 hover:from-blue-600 hover:to-blue-700 text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-300 flex items-center gap-2 transform hover:scale-105 sm:hover:scale-110 active:scale-95 hover:shadow-2xl hover:shadow-blue-500/50 border border-gray-600 hover:border-blue-500 overflow-hidden text-sm sm:text-base hover:-translate-y-1">
                  <span className="absolute inset-0 transition-opacity duration-300 opacity-0 bg-gradient-to-r from-blue-500 to-blue-600 group-hover:opacity-100"></span>
                  <Linkedin size={16} className="sm:w-[18px] sm:h-[18px] relative group-hover:rotate-12 transition-transform duration-300" />
                  <span className="relative font-medium">LinkedIn</span>
                </a>
              </div>
              <RotatingBadge imageSrc={heroImage} />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="px-4 py-16 bg-gray-800 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-3xl font-bold text-center text-blue-400 transition-transform duration-300 hover:scale-105">Projects</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, idx) => (
              <div key={idx} className="project-card">
                <div className="project-overlay" aria-hidden="true" />
                <div className="relative z-10">
                  {project.images && project.images.length > 0 && (
                    <div className="mb-4 overflow-hidden rounded-lg">
                      <ImageCarousel images={project.images} />
                    </div>
                  )}
                  <h3 className="mb-2 text-xl font-semibold text-blue-200">{project.title}</h3>
                  <p className="mb-3 text-sm leading-relaxed text-gray-300">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.stack.map((tech) => (
                      <span key={tech} className="project-pill">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-4 py-16 bg-gray-800 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-3xl font-bold text-center text-blue-400 transition-transform duration-300 hover:scale-105">About Me</h2>
          <div className="relative p-6 overflow-hidden transition-all duration-500 bg-gray-900 border border-gray-700 rounded-lg sm:p-8 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/20 hover:scale-105 group">
            <div className="absolute inset-0 opacity-0 shimmer-effect group-hover:opacity-100"></div>
            <p className="relative z-10 mb-4 leading-relaxed text-gray-300">
              I am a Computer Science Engineering student with a strong passion for coding and problem-solving. My journey in tech has been driven by curiosity and a continuous desire to learn and create innovative solutions to real-world problems.
            </p>
            <p className="relative z-10 mb-4 leading-relaxed text-gray-300">
              Throughout my academic journey, I've expanded my expertise across modern web technologies including React, Node.js, and MongoDB, while building projects that combine IoT, AI, and full-stack development. I've actively participated in hackathons like the Smart India Hackathon, where I tackle challenging problems and turn ideas into working solutions.
            </p>
            <p className="relative z-10 leading-relaxed text-gray-300">
              I'm constantly exploring new technologies—from designing responsive UIs with Tailwind CSS and Figma to implementing cloud solutions and building intelligent systems with Machine Learning. Beyond coding, I enjoy strategic games like chess and carrom, which sharpen my critical thinking and decision-making skills that I apply to my technical work.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-3xl font-bold text-center text-blue-400 transition-transform duration-300 hover:scale-105">Skills & Technologies</h2>
          
          <div className="grid grid-cols-1 gap-8 mb-12 lg:grid-cols-2 xl:grid-cols-3">
            {skillCategories.map((category, index) => (
              <div
                key={index}
                className={`relative p-6 overflow-hidden transition-all duration-500 bg-gray-800 border border-gray-700 rounded-lg hover:scale-105 group ${category.accentClass}`}
              >
                <div className="absolute inset-0 opacity-0 shimmer-effect group-hover:opacity-100"></div>
                <h3 className="relative z-10 flex items-center gap-2 mb-4 text-xl font-semibold text-blue-300">
                  {category.icon}
                  <span>{category.title}</span>
                </h3>
                <div className="relative z-10 flex flex-wrap justify-center gap-2 sm:justify-start">
                  {category.skills.map((skill) => (
                    <div key={skill} className="skill-tooltip" data-tooltip={skill}>
                      <button
                        className={`px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-900 text-xs sm:text-sm font-medium rounded-full border border-gray-700 transform hover:scale-105 sm:hover:scale-110 active:scale-95 hover:shadow-lg transition-all duration-300 cursor-pointer whitespace-nowrap hover:-translate-y-1 hover:bg-gradient-to-r ${category.pillClass}`}
                      >
                        {skill}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Soft Skills */}
            <div className="relative p-6 overflow-hidden transition-all duration-500 bg-gray-800 border border-gray-700 rounded-lg hover:border-rose-500 hover:shadow-rose-500/20 hover:scale-105 group">
              <div className="absolute inset-0 opacity-0 shimmer-effect group-hover:opacity-100"></div>
              <h3 className="relative z-10 flex items-center gap-2 mb-4 text-xl font-semibold text-rose-300">
                <Target size={24} className="transition-transform duration-300 hover:rotate-12 animate-float" />
                Soft Skills
              </h3>
              <div className="relative z-10 flex flex-wrap justify-center gap-2 sm:justify-start">
                {softSkills.map((skill, index) => (
                  <div key={index} className="skill-tooltip" data-tooltip={skill}>
                    <button className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-900 text-xs sm:text-sm font-medium rounded-full border border-gray-700 hover:bg-gradient-to-r hover:from-rose-500 hover:to-orange-500 hover:border-rose-400 transform hover:scale-105 sm:hover:scale-110 active:scale-95 hover:shadow-lg hover:shadow-rose-500/50 transition-all duration-300 cursor-pointer whitespace-nowrap hover:-translate-y-1">
                      {skill}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="px-4 py-16 bg-gray-800 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-3xl font-bold text-center text-blue-400 transition-transform duration-300 hover:scale-105">Education & Training</h2>
          
          {/* Main Education Card */}
          <div className="relative p-6 mb-6 overflow-hidden transition-all duration-500 bg-gray-900 border border-gray-700 rounded-lg sm:p-8 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/20 hover:scale-105 group">
            <div className="absolute inset-0 opacity-0 shimmer-effect group-hover:opacity-100"></div>
            <div className="relative z-10 flex items-start gap-4 mb-4">
              <BookOpen className="flex-shrink-0 text-blue-400 transition-transform duration-300 hover:rotate-12 animate-float" size={28} />
              <div>
                <h3 className="text-xl font-semibold text-blue-300">B-Tech in Computer Science Engineering</h3>
                <p className="text-gray-400">Geethanjali College of Engineering and Technology</p>
                <p className="mb-2 text-gray-500">Expected Graduation: September 2027</p>
                <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 bg-green-500/10 text-green-400 rounded-full border border-green-500/30 font-semibold text-xs sm:text-sm transform hover:scale-105 sm:hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer hover:-translate-y-0.5 hover:shadow-lg hover:shadow-green-500/30">
                  GPA: 8.31
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 mb-6 lg:grid-cols-2">
            {/* Core Coursework */}
            <div className="relative p-6 overflow-hidden transition-all duration-500 bg-gray-900 border border-gray-700 rounded-lg hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/20 hover:scale-105 group">
              <div className="absolute inset-0 opacity-0 shimmer-effect group-hover:opacity-100"></div>
              <h3 className="relative z-10 mb-4 text-lg font-semibold text-blue-300">Core Coursework</h3>
              <div className="relative z-10 flex flex-wrap justify-center gap-2 sm:justify-start">
                {coursework.map((course, index) => (
                  <div key={index} className="skill-tooltip" data-tooltip={course}>
                    <button className="px-2.5 sm:px-3 py-1 sm:py-1.5 bg-gray-800 text-xs sm:text-sm font-medium rounded-full border border-gray-600 hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-500 hover:border-blue-400 transform hover:scale-105 sm:hover:scale-110 active:scale-95 hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 cursor-pointer whitespace-nowrap hover:-translate-y-1 hover:rotate-1">
                      {course}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="relative p-6 overflow-hidden transition-all duration-500 bg-gray-900 border border-gray-700 rounded-lg hover:border-green-500 hover:shadow-xl hover:shadow-green-500/20 hover:scale-105 group">
              <div className="absolute inset-0 opacity-0 shimmer-effect group-hover:opacity-100"></div>
              <h3 className="relative z-10 mb-4 text-lg font-semibold text-green-300">Certifications & Courses</h3>
              <div className="relative z-10 flex flex-wrap justify-center gap-2 sm:justify-start">
                {certifications.map((cert, index) => (
                  <div key={index} className="skill-tooltip" data-tooltip={cert}>
                    <button className="px-2.5 sm:px-3 py-1 sm:py-1.5 bg-gray-800 text-xs sm:text-sm font-medium rounded-full border border-gray-600 hover:bg-gradient-to-r hover:from-green-500 hover:to-emerald-500 hover:border-green-400 transform hover:scale-105 sm:hover:scale-110 active:scale-95 hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300 cursor-pointer whitespace-nowrap hover:-translate-y-1 hover:-rotate-1">
                      {cert}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Hackathons */}
          <div className="relative p-6 overflow-hidden transition-all duration-500 bg-gray-900 border border-gray-700 rounded-lg hover:border-yellow-500 hover:shadow-xl hover:shadow-yellow-500/20 hover:scale-105 group">
            <div className="absolute inset-0 opacity-0 shimmer-effect group-hover:opacity-100"></div>
            <div className="relative z-10 flex items-start gap-4">
              <Award className="flex-shrink-0 text-yellow-400 transition-transform duration-300 hover:rotate-12 animate-float" size={28} />
              <div>
                <h3 className="mb-2 text-lg font-semibold text-yellow-300">Hackathons & Activities</h3>
                <p className="text-gray-300">Actively participated in multiple hackathons including the Smart India Hackathon, focusing on problem-solving and developing innovative real-world applications.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Languages Section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-3xl font-bold text-center text-blue-400 transition-transform duration-300 hover:scale-105">Languages</h2>
          <div className="flex justify-center">
            <div className="relative p-6 overflow-hidden transition-all duration-500 bg-gray-800 border border-gray-700 rounded-lg hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/20 hover:scale-105 group">
              <div className="absolute inset-0 opacity-0 shimmer-effect group-hover:opacity-100"></div>
              <div className="relative z-10 flex items-center gap-3 mb-4">
                <Globe className="text-blue-400 animate-float" size={24} />
                <h3 className="text-xl font-semibold text-blue-300">Known Languages</h3>
              </div>
              <div className="relative z-10 flex flex-wrap justify-center gap-2 sm:gap-3">
                {languages.map((language, index) => (
                  <div
                    key={index}
                    className="px-4 py-2 text-sm font-medium transition-all duration-300 transform bg-gray-900 border-2 border-gray-700 rounded-lg cursor-pointer sm:px-6 sm:py-3 sm:text-base hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 hover:border-blue-400 hover:scale-105 sm:hover:scale-110 active:scale-95 hover:shadow-lg hover:shadow-blue-500/50 whitespace-nowrap hover:-translate-y-1 hover:rotate-2"
                  >
                    {language}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-4 py-16 bg-gray-800 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-8 text-3xl font-bold text-blue-400 transition-transform duration-300 hover:scale-105">Get In Touch</h2>
          <p className="mb-8 text-gray-300">Feel free to reach out for collaborations, opportunities, or just to connect!</p>
          
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            <a href="mailto:akellachakry@gmail.com" className="relative p-4 overflow-hidden transition-all duration-500 transform bg-gray-900 border border-gray-700 rounded-lg hover:bg-gray-700 sm:p-6 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/30 hover:scale-105 sm:hover:scale-110 active:scale-95 group hover:-translate-y-1">
              <div className="absolute inset-0 transition-all duration-500 bg-gradient-to-br from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10"></div>
              <Mail className="relative z-10 mx-auto mb-2 text-blue-400 transition-all duration-300 sm:mb-3 group-hover:scale-125 group-hover:rotate-12 animate-float" size={28} />
              <h3 className="relative z-10 mb-1 text-sm font-semibold sm:mb-2 sm:text-base">Email</h3>
              <p className="relative z-10 text-xs text-gray-400 break-all transition-colors duration-300 sm:text-sm group-hover:text-blue-400">akellachakry@gmail.com</p>
            </a>
            
            <a href="https://www.linkedin.com/in/a-atchayya-sastry-481484291" target="_blank" rel="noopener noreferrer" className="relative p-4 overflow-hidden transition-all duration-500 transform bg-gray-900 border border-gray-700 rounded-lg hover:bg-gray-700 sm:p-6 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/30 hover:scale-105 sm:hover:scale-110 active:scale-95 group hover:-translate-y-1">
              <div className="absolute inset-0 transition-all duration-500 bg-gradient-to-br from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:to-cyan-500/10"></div>
              <Linkedin className="relative z-10 mx-auto mb-2 text-blue-400 transition-all duration-300 sm:mb-3 group-hover:scale-125 group-hover:rotate-12 animate-float" size={28} />
              <h3 className="relative z-10 mb-1 text-sm font-semibold sm:mb-2 sm:text-base">LinkedIn</h3>
              <p className="relative z-10 text-xs text-gray-400 transition-colors duration-300 sm:text-sm group-hover:text-blue-400">Connect with me</p>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-8 bg-gray-900 border-t border-gray-700">
        <div className="mx-auto text-center max-w-7xl">
          <p className="text-gray-400">© 2026 Akella Atchayya Sastry. All rights reserved.</p>
          <p className="mt-2 text-sm text-gray-500">Hyderabad, India</p>
        </div>
      </footer>

    </div>
  );
}

function ImageCarousel({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = (e) => {
    e.preventDefault();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e) => {
    e.preventDefault();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative h-48 overflow-hidden bg-gray-900 rounded-lg group">
      <img
        src={images[currentIndex]}
        alt={`Project screenshot ${currentIndex + 1}`}
        className="object-cover w-full h-full transition-opacity duration-300"
      />
      {images.length > 1 && (
        <>
          <button
            onClick={prevImage}
            className="absolute z-10 p-2 text-white transition-all duration-300 -translate-y-1/2 rounded-full opacity-0 left-2 top-1/2 bg-black/50 hover:bg-black/75 group-hover:opacity-100"
          >
            &#10094;
          </button>
          <button
            onClick={nextImage}
            className="absolute z-10 p-2 text-white transition-all duration-300 -translate-y-1/2 rounded-full opacity-0 right-2 top-1/2 bg-black/50 hover:bg-black/75 group-hover:opacity-100"
          >
            &#10095;
          </button>
          <div className="absolute flex gap-2 -translate-x-1/2 bottom-2 left-1/2">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentIndex ? 'bg-blue-400 w-6' : 'bg-gray-500'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function RotatingBadge({ imageSrc }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    const rotateY = (offsetX / rect.width) * 18;
    const rotateX = -(offsetY / rect.height) * 18;
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <div className="flex justify-center mt-6 animate-fadeIn" style={{ animationDelay: '0.8s' }}>
      <div
        className="rotator-scene"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        <div className="rotator-shell">
          <div className="rotator-glow" aria-hidden="true" />
          <div className="rotator-core">
            <img src={imageSrc} alt="Technology badge" className="rotator-image" />
          </div>
        </div>
      </div>
    </div>
  );
}

function PhotoCard({ imageSrc }) {
  return (
    <div className="photo-card animate-fadeIn" style={{ animationDelay: '0.2s' }}>
      <div className="photo-overlay" aria-hidden="true" />
      <img src={imageSrc} alt="Profile" className="photo-image" />
    </div>
  );
}
import React, { useEffect, useState } from 'react';
import { Menu, X, Linkedin, Mail, Phone, Code, Award, BookOpen, Target, Globe, Sun, Moon } from 'lucide-react';
import heroImage from '../image2.jpg';
import profilePhoto from '../intro.jpg';
import './App.css';

const technicalSkills = ['Java', 'C', 'Python', 'SQL', 'DBMS', 'MongoDB', 'Power BI', 'IoT', 'Data Structures', 'Algorithms'];
const softSkills = ['Leadership', 'Problem Solving', 'Communication', 'Collaboration', 'Multitasking', 'Decision Making', 'Attention to Detail', 'Logical Reasoning'];
const coursework = ['Java Programming', 'DBMS', 'Data Structures', 'Algorithms', 'MongoDB', 'IoT Fundamentals', 'AI Fundamentals'];
const certifications = ['Python Programming', 'Data Analysis', 'Power BI', 'SQL Server', 'IoT Management', 'Product-a-thon IoT 3.0'];
const languages = ['Telugu', 'English', 'Hindi'];
const projects = [
  {
    title: 'Smart Campus Assistant',
    description: 'Voice-enabled assistant for campus info, notifications, and facility booking.',
    stack: ['React', 'Node', 'Express', 'MongoDB'],
  },
  {
    title: 'IoT Energy Monitor',
    description: 'Real-time dashboard for device power usage with anomaly alerts.',
    stack: ['Python', 'Flask', 'MQTT', 'Power BI'],
  },
  {
    title: 'Placement Insights',
    description: 'Analytics toolkit for placement trends, recruiter signals, and student readiness.',
    stack: ['SQL', 'Python', 'Pandas', 'Tableau'],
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
    <div className="min-h-screen bg-gray-900 text-gray-100 app-shell">
      {/* 3D Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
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
      <nav className="fixed top-0 w-full bg-gray-800 shadow-lg z-50 border-b border-gray-700 backdrop-blur-sm bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-blue-400 hover:scale-110 transition-transform duration-300 cursor-pointer">AAS</h1>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('home')} className="hover:text-blue-400 transition-all duration-300 hover:scale-110 relative group">
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button onClick={() => scrollToSection('about')} className="hover:text-blue-400 transition-all duration-300 hover:scale-110 relative group">
                About
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button onClick={() => scrollToSection('skills')} className="hover:text-blue-400 transition-all duration-300 hover:scale-110 relative group">
                Skills
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button onClick={() => scrollToSection('education')} className="hover:text-blue-400 transition-all duration-300 hover:scale-110 relative group">
                Education
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button onClick={() => scrollToSection('contact')} className="hover:text-blue-400 transition-all duration-300 hover:scale-110 relative group">
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-300"></span>
              </button>
            </div>

            <div className="hidden md:flex items-center gap-3">
              <button onClick={toggleTheme} className="p-2 rounded-full border border-gray-700 hover:border-blue-500 bg-gray-900 hover:bg-gray-800 transition-all duration-300 flex items-center gap-2">
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                <span className="text-sm hidden lg:inline">{theme === 'dark' ? 'Light' : 'Dark'} mode</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={toggleMenu} className="text-gray-300 hover:text-white transition-all duration-300 hover:scale-110 hover:rotate-90">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-800 border-t border-gray-700 animate-slideDown">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left px-3 py-2 hover:bg-gray-700 rounded transition-all duration-300 hover:translate-x-2 hover:text-blue-400">Home</button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left px-3 py-2 hover:bg-gray-700 rounded transition-all duration-300 hover:translate-x-2 hover:text-blue-400">About</button>
              <button onClick={() => scrollToSection('skills')} className="block w-full text-left px-3 py-2 hover:bg-gray-700 rounded transition-all duration-300 hover:translate-x-2 hover:text-blue-400">Skills</button>
              <button onClick={() => scrollToSection('education')} className="block w-full text-left px-3 py-2 hover:bg-gray-700 rounded transition-all duration-300 hover:translate-x-2 hover:text-blue-400">Education</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-3 py-2 hover:bg-gray-700 rounded transition-all duration-300 hover:translate-x-2 hover:text-blue-400">Contact</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 gradient-bg">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-[340px,1fr] gap-10 items-center">
            <div className="flex justify-center lg:justify-start">
              <PhotoCard imageSrc={profilePhoto} />
            </div>
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 animate-fadeIn">
                <span className="text-blue-400 hover:text-blue-300 transition-colors duration-300 inline-block hover:scale-105 cursor-pointer">Akella Atchayya Sastry</span>
              </h1>
              <p className="text-xl sm:text-2xl text-gray-300 mb-6 animate-fadeIn animate-pulse-slow" style={{animationDelay: '0.2s'}}>Computer Science Engineering Student</p>
              <p className="text-lg text-gray-400 max-w-3xl mb-8 animate-fadeIn mx-auto lg:mx-0" style={{animationDelay: '0.4s'}}>
                B-Tech student at Geethanjali College of Engineering and Technology with a passion for coding, problem-solving, and innovative solutions
              </p>
              <div className="flex flex-wrap lg:justify-start justify-center gap-3 sm:gap-4 mb-8 animate-fadeIn" style={{animationDelay: '0.6s'}}>
                <a href="mailto:akellachakry@gmail.com" className="group relative bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-300 flex items-center gap-2 transform hover:scale-105 sm:hover:scale-110 active:scale-95 hover:shadow-2xl hover:shadow-blue-500/50 overflow-hidden text-sm sm:text-base hover:-translate-y-1">
                  <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
                  <Mail size={16} className="sm:w-[18px] sm:h-[18px] group-hover:rotate-12 transition-transform duration-300" />
                  <span className="relative font-medium">Get In Touch</span>
                </a>
                <a href="https://www.linkedin.com/in/a-atchayya-sastry-481484291" target="_blank" rel="noopener noreferrer" className="group relative bg-gradient-to-r from-gray-700 to-gray-800 hover:from-blue-600 hover:to-blue-700 text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-300 flex items-center gap-2 transform hover:scale-105 sm:hover:scale-110 active:scale-95 hover:shadow-2xl hover:shadow-blue-500/50 border border-gray-600 hover:border-blue-500 overflow-hidden text-sm sm:text-base hover:-translate-y-1">
                  <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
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
      <section id="projects" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-10 text-center text-blue-400 hover:scale-105 transition-transform duration-300">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, idx) => (
              <div key={idx} className="project-card">
                <div className="project-overlay" aria-hidden="true" />
                <div className="relative z-10">
                  <h3 className="text-xl font-semibold text-blue-200 mb-2">{project.title}</h3>
                  <p className="text-gray-300 mb-3 text-sm leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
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
      <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-blue-400 hover:scale-105 transition-transform duration-300">About Me</h2>
          <div className="bg-gray-900 rounded-lg p-6 sm:p-8 border border-gray-700 hover:border-blue-500 transition-all duration-500 hover:shadow-xl hover:shadow-blue-500/20 hover:scale-105 relative overflow-hidden group">
            <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100"></div>
            <p className="text-gray-300 leading-relaxed mb-4 relative z-10">
              I am a Computer Science Engineering student with a strong passion for coding and problem-solving. My journey in tech has been driven by curiosity and a desire to create innovative solutions to real-world problems.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4 relative z-10">
              With solid skills in Java, C, and DBMS, I've actively participated in hackathons including the Smart India Hackathon, where I enjoy tackling challenging tasks and developing creative solutions. I'm constantly learning new technologies and expanding my knowledge base.
            </p>
            <p className="text-gray-300 leading-relaxed relative z-10">
              Beyond coding, I enjoy strategic games like chess and carrom, which help me develop critical thinking and quick decision-making skills that I apply to my technical work.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-blue-400 hover:scale-105 transition-transform duration-300">Skills & Technologies</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Technical Skills */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-blue-500 transition-all duration-500 hover:shadow-xl hover:shadow-blue-500/20 hover:scale-105 relative overflow-hidden group">
              <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100"></div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-blue-300 relative z-10">
                <Code size={24} className="hover:rotate-12 transition-transform duration-300 animate-float" />
                Technical Skills
              </h3>
              <div className="flex flex-wrap gap-2 justify-center sm:justify-start relative z-10">
                {technicalSkills.map((skill, index) => (
                  <div key={index} className="skill-tooltip" data-tooltip={skill}>
                    <button className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-900 text-xs sm:text-sm font-medium rounded-full border border-gray-700 hover:bg-gradient-to-r hover:from-blue-500 hover:to-cyan-500 hover:border-blue-400 transform hover:scale-105 sm:hover:scale-110 active:scale-95 hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 cursor-pointer whitespace-nowrap hover:-translate-y-1">
                      {skill}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Soft Skills */}
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-purple-500 transition-all duration-500 hover:shadow-xl hover:shadow-purple-500/20 hover:scale-105 relative overflow-hidden group">
              <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100"></div>
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-purple-300 relative z-10">
                <Target size={24} className="hover:rotate-12 transition-transform duration-300 animate-float" />
                Soft Skills
              </h3>
              <div className="flex flex-wrap gap-2 justify-center sm:justify-start relative z-10">
                {softSkills.map((skill, index) => (
                  <div key={index} className="skill-tooltip" data-tooltip={skill}>
                    <button className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-900 text-xs sm:text-sm font-medium rounded-full border border-gray-700 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:border-purple-400 transform hover:scale-105 sm:hover:scale-110 active:scale-95 hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 cursor-pointer whitespace-nowrap hover:-translate-y-1">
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
      <section id="education" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-blue-400 hover:scale-105 transition-transform duration-300">Education & Training</h2>
          
          {/* Main Education Card */}
          <div className="bg-gray-900 rounded-lg p-6 sm:p-8 mb-6 border border-gray-700 hover:border-blue-500 transition-all duration-500 hover:shadow-xl hover:shadow-blue-500/20 hover:scale-105 relative overflow-hidden group">
            <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100"></div>
            <div className="flex items-start gap-4 mb-4 relative z-10">
              <BookOpen className="text-blue-400 flex-shrink-0 hover:rotate-12 transition-transform duration-300 animate-float" size={28} />
              <div>
                <h3 className="text-xl font-semibold text-blue-300">B-Tech in Computer Science Engineering</h3>
                <p className="text-gray-400">Geethanjali College of Engineering and Technology</p>
                <p className="text-gray-500 mb-2">Expected Graduation: September 2027</p>
                <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 bg-green-500/10 text-green-400 rounded-full border border-green-500/30 font-semibold text-xs sm:text-sm transform hover:scale-105 sm:hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer hover:-translate-y-0.5 hover:shadow-lg hover:shadow-green-500/30">
                  GPA: 8.26
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Core Coursework */}
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-700 hover:border-blue-500 transition-all duration-500 hover:shadow-xl hover:shadow-blue-500/20 hover:scale-105 relative overflow-hidden group">
              <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100"></div>
              <h3 className="text-lg font-semibold mb-4 text-blue-300 relative z-10">Core Coursework</h3>
              <div className="flex flex-wrap gap-2 justify-center sm:justify-start relative z-10">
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
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-700 hover:border-green-500 transition-all duration-500 hover:shadow-xl hover:shadow-green-500/20 hover:scale-105 relative overflow-hidden group">
              <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100"></div>
              <h3 className="text-lg font-semibold mb-4 text-green-300 relative z-10">Certifications & Courses</h3>
              <div className="flex flex-wrap gap-2 justify-center sm:justify-start relative z-10">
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
          <div className="bg-gray-900 rounded-lg p-6 border border-gray-700 hover:border-yellow-500 transition-all duration-500 hover:shadow-xl hover:shadow-yellow-500/20 hover:scale-105 relative overflow-hidden group">
            <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100"></div>
            <div className="flex items-start gap-4 relative z-10">
              <Award className="text-yellow-400 flex-shrink-0 hover:rotate-12 transition-transform duration-300 animate-float" size={28} />
              <div>
                <h3 className="text-lg font-semibold mb-2 text-yellow-300">Hackathons & Activities</h3>
                <p className="text-gray-300">Actively participated in multiple hackathons including the Smart India Hackathon, focusing on problem-solving and developing innovative real-world applications.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Languages Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center text-blue-400 hover:scale-105 transition-transform duration-300">Languages</h2>
          <div className="flex justify-center">
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-blue-500 transition-all duration-500 hover:shadow-xl hover:shadow-blue-500/20 hover:scale-105 relative overflow-hidden group">
              <div className="absolute inset-0 shimmer-effect opacity-0 group-hover:opacity-100"></div>
              <div className="flex items-center gap-3 mb-4 relative z-10">
                <Globe className="text-blue-400 animate-float" size={24} />
                <h3 className="text-xl font-semibold text-blue-300">Known Languages</h3>
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-3 justify-center relative z-10">
                {languages.map((language, index) => (
                  <div
                    key={index}
                    className="px-4 sm:px-6 py-2 sm:py-3 bg-gray-900 text-sm sm:text-base font-medium rounded-lg border-2 border-gray-700 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 hover:border-blue-400 transform hover:scale-105 sm:hover:scale-110 active:scale-95 hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 cursor-pointer whitespace-nowrap hover:-translate-y-1 hover:rotate-2"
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
      <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-blue-400 hover:scale-105 transition-transform duration-300">Get In Touch</h2>
          <p className="text-gray-300 mb-8">Feel free to reach out for collaborations, opportunities, or just to connect!</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            <a href="mailto:akellachakry@gmail.com" className="bg-gray-900 hover:bg-gray-700 rounded-lg p-4 sm:p-6 transition-all duration-500 border border-gray-700 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/30 transform hover:scale-105 sm:hover:scale-110 active:scale-95 group relative overflow-hidden hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 transition-all duration-500"></div>
              <Mail className="mx-auto mb-2 sm:mb-3 text-blue-400 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300 relative z-10 animate-float" size={28} />
              <h3 className="font-semibold mb-1 sm:mb-2 relative z-10 text-sm sm:text-base">Email</h3>
              <p className="text-xs sm:text-sm text-gray-400 group-hover:text-blue-400 transition-colors duration-300 relative z-10 break-all">akellachakry@gmail.com</p>
            </a>
            
            <a href="tel:+918522917404" className="bg-gray-900 hover:bg-gray-700 rounded-lg p-4 sm:p-6 transition-all duration-500 border border-gray-700 hover:border-green-500 hover:shadow-2xl hover:shadow-green-500/30 transform hover:scale-105 sm:hover:scale-110 active:scale-95 group relative overflow-hidden hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-green-500/0 group-hover:from-green-500/10 group-hover:to-emerald-500/10 transition-all duration-500"></div>
              <Phone className="mx-auto mb-2 sm:mb-3 text-blue-400 group-hover:text-green-400 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300 relative z-10 animate-float" size={28} />
              <h3 className="font-semibold mb-1 sm:mb-2 relative z-10 text-sm sm:text-base">Phone</h3>
              <p className="text-xs sm:text-sm text-gray-400 group-hover:text-green-400 transition-colors duration-300 relative z-10">+91 8522917404</p>
            </a>
            
            <a href="https://www.linkedin.com/in/a-atchayya-sastry-481484291" target="_blank" rel="noopener noreferrer" className="bg-gray-900 hover:bg-gray-700 rounded-lg p-4 sm:p-6 transition-all duration-500 border border-gray-700 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/30 transform hover:scale-105 sm:hover:scale-110 active:scale-95 group relative overflow-hidden sm:col-span-2 md:col-span-1 hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:to-cyan-500/10 transition-all duration-500"></div>
              <Linkedin className="mx-auto mb-2 sm:mb-3 text-blue-400 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300 relative z-10 animate-float" size={28} />
              <h3 className="font-semibold mb-1 sm:mb-2 relative z-10 text-sm sm:text-base">LinkedIn</h3>
              <p className="text-xs sm:text-sm text-gray-400 group-hover:text-blue-400 transition-colors duration-300 relative z-10">Connect with me</p>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-700 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">© 2026 Akella Atchayya Sastry. All rights reserved.</p>
          <p className="text-gray-500 text-sm mt-2">Hyderabad, India</p>
        </div>
      </footer>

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
    <div className="mt-6 flex justify-center animate-fadeIn" style={{ animationDelay: '0.8s' }}>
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
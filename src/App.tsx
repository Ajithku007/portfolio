import React, { useState, useEffect } from 'react';
import { Mail, Github, Linkedin, ExternalLink, Terminal, Database, Layers, Send, MapPin, GraduationCap, Calendar } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [symbolRotation, setSymbolRotation] = useState({ x: 0, y: 0 });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const symbolRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
      
      if (symbolRef.current) {
        const rect = symbolRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const deltaX = e.clientX - centerX;
        const deltaY = e.clientY - centerY;
        
        const rotateY = (deltaX / window.innerWidth) * 50;
        const rotateX = -(deltaY / window.innerHeight) * 50;
        
        setSymbolRotation({ x: rotateX, y: rotateY });
      }
    };
    
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 200;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
          }
          
          // Check if section is in viewport for animation
          const rect = element.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.75 && rect.bottom > 0) {
            setVisibleSections(prev => {
              const newSet = new Set(prev);
              newSet.add(section);
              return newSet;
            });
          }
        }
      }
    };
    
    // Initial check
    handleScroll();
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const projects = [
    { 
      title: 'Rentowl: Online Rental Marketplace', 
      desc: 'Comprehensive rental marketplace platform built with Django and React, featuring real-time listings, secure payment integration, and advanced search capabilities.',
      tech: ['Django', 'React', 'PostgreSQL', 'Redis'],
      image: '/projects/pro1.png'
    },
    { 
      title: 'E-commerce Platform', 
      desc: 'Full-featured online shopping platform with inventory management, shopping cart, payment gateway integration, and admin dashboard.',
      tech: ['Django', 'React', 'Stripe', 'AWS'],
      image: '/projects/pro2.png'
    },
    { 
      title: 'Todo App', 
      desc: 'Task management application with real-time updates, drag-and-drop functionality, and collaborative features for team productivity.',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      image: '/projects/pro3.png'
    }
  ];

const skills = [
  { name: 'Django', logo: 'https://img.icons8.com/color/96/django.png' },
  { name: 'Python', logo: 'https://img.icons8.com/color/96/python.png' },
  { name: 'React', logo: 'https://img.icons8.com/color/96/react-native.png' },
  { name: 'JavaScript', logo: 'https://img.icons8.com/color/96/javascript.png' },
  { name: 'REST API', logo: 'https://img.icons8.com/fluency/96/api.png' },
  { name: 'HTML', logo: 'https://img.icons8.com/color/96/html-5.png' },
  { name: 'CSS', logo: 'https://img.icons8.com/color/96/css3.png' },
  { name: 'Bootstrap', logo: 'https://img.icons8.com/color/96/bootstrap.png' },
  { name: 'Git', logo: 'https://img.icons8.com/color/96/git.png' },
  { name: 'GitHub', logo: 'https://img.icons8.com/ios-glyphs/96/github.png' },
  { name: 'MySQL', logo: 'https://img.icons8.com/color/96/mysql-logo.png' },
  { name: 'Figma', logo: 'https://img.icons8.com/color/96/figma.png' }
];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
      const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
      window.location.href = `mailto:ajithunnikrishnanku@gmail.com?subject=${subject}&body=${body}`;
      alert(`Thank you ${formData.name}! Your email client will open to send the message.`);
      setFormData({ name: '', email: '', message: '' });
    } else {
      alert('Please fill in all fields');
    }
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden scroll-smooth">
      <div className="fixed inset-0 bg-black -z-10">
        {[...Array(200)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full"
            style={{
              width: Math.random() * 3 + 'px',
              height: Math.random() * 3 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              opacity: Math.random() * 0.8 + 0.2,
            }}
          />
        ))}
      </div>
      
      <div className="fixed inset-0 opacity-30 -z-10">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animation: `float ${Math.random() * 60 + 50}s infinite linear`,
              animationDelay: `${Math.random() * 15}s`,
            }}
          />
        ))}
      </div>

      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 backdrop-blur-2xl bg-gradient-to-r from-white/20 via-white/15 to-white/20 border border-white/30 shadow-lg shadow-white/10 rounded-2xl px-16 py-4 min-w-[800px]">
        <div className="flex justify-center items-center relative">
          <div className="flex gap-16 relative z-10">
            {['home', 'about', 'projects', 'skills', 'contact'].map(section => (
              <a
                key={section}
                href={`#${section}`}
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById(section);
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className={`capitalize transition-all duration-300 text-lg cursor-pointer ${
                  activeSection === section 
                    ? 'text-indigo-400 font-semibold' 
                    : 'text-gray-200 hover:text-indigo-300'
                }`}
              >
                {section}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <section id="home" className="relative min-h-screen flex items-center px-6 pt-20">
        <div className="w-full max-w-7xl mx-auto">
          <div className="text-left max-w-2xl z-10 mb-12 mt-20">
            <div className="mb-4 text-indigo-400 font-mono text-lg animate-pulse">Hi there! 👋</div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
              I'm Ajith
            </h1>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-600 bg-clip-text text-transparent">
              Python Django Full Stack Developer
            </h2>
            <p className="text-xl md:text-2xl text-gray-400 mb-8">
              Crafting powerful web applications with Django & React
            </p>
          </div>
        
          <div className="flex justify-center items-center z-10 w-full">
            <div 
              ref={symbolRef}
              className="relative inline-block cursor-pointer"
              style={{ perspective: '1000px' }}
            >
              <div 
                className="relative transition-transform duration-200 ease-out"
                style={{
                  transform: `rotateX(${symbolRotation.x}deg) rotateY(${symbolRotation.y}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                <div 
                  className="absolute inset-0 font-black blur-sm"
                  style={{
                    fontSize: '14rem',
                    fontWeight: 900,
                    transform: 'translateZ(-60px)',
                    background: 'linear-gradient(135deg, #0a0a0a 0%, #1c1c1c 25%, #2e2e2e 50%, #1c1c1c 75%, #0a0a0a 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    backgroundSize: '200% 200%',
                    animation: 'liquidFlow 8s ease-in-out infinite',
                    WebkitTextStroke: '3px rgba(20, 20, 20, 0.8)',
                  }}
                >
                  &lt;/&gt;
                </div>
                
                <div 
                  className="absolute inset-0 font-black blur-[1px]"
                  style={{
                    fontSize: '14rem',
                    fontWeight: 900,
                    transform: 'translateZ(-40px)',
                    background: 'linear-gradient(135deg, #2e2e2e 0%, #404040 25%, #525252 50%, #404040 75%, #2e2e2e 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    backgroundSize: '200% 200%',
                    animation: 'liquidFlow 7s ease-in-out infinite',
                    WebkitTextStroke: '2px rgba(50, 50, 50, 0.7)',
                  }}
                >
                  &lt;/&gt;
                </div>
                
                <div 
                  className="absolute inset-0 font-black"
                  style={{
                    fontSize: '14rem',
                    fontWeight: 900,
                    transform: 'translateZ(-20px)',
                    background: 'linear-gradient(135deg, #525252 0%, #6e6e6e 20%, #8a8a8a 40%, #a6a6a6 50%, #8a8a8a 60%, #6e6e6e 80%, #525252 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    backgroundSize: '200% 200%',
                    animation: 'liquidFlow 6s ease-in-out infinite',
                    WebkitTextStroke: '2px rgba(90, 90, 90, 0.6)',
                    filter: 'blur(0.5px)',
                  }}
                >
                  &lt;/&gt;
                </div>
                
                <div 
                  className="relative font-black"
                  style={{
                    fontSize: '14rem',
                    fontWeight: 900,
                    transform: 'translateZ(0px)',
                    background: 'linear-gradient(145deg, #fafafa 0%, #e8e8e8 8%, #d0d0d0 18%, #b0b0b0 30%, #8c8c8c 45%, #707070 50%, #8c8c8c 55%, #b0b0b0 70%, #d0d0d0 82%, #e8e8e8 92%, #fafafa 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    backgroundSize: '300% 300%',
                    animation: 'liquidFlow 5s ease-in-out infinite',
                    textShadow: '1px 1px 15px rgba(0,0,0,0.9), 2px 2px 30px rgba(0,0,0,0.7), 3px 3px 45px rgba(0,0,0,0.5)',
                    WebkitTextStroke: '1px rgba(180, 180, 180, 0.4)',
                    filter: 'brightness(1.2) contrast(1.5) blur(0.3px)',
                  }}
                >
                  &lt;/&gt;
                </div>
                
                <div 
                  className="absolute inset-0 font-black opacity-85"
                  style={{
                    fontSize: '14rem',
                    fontWeight: 900,
                    transform: 'translateZ(15px)',
                    background: 'linear-gradient(155deg, rgba(255,255,255,1) 0%, rgba(250,250,250,0.9) 3%, rgba(235,235,235,0.7) 8%, rgba(210,210,210,0.4) 15%, transparent 25%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    backgroundSize: '200% 200%',
                    animation: 'liquidShine 4s ease-in-out infinite',
                  }}
                >
                  &lt;/&gt;
                </div>
                
                <div 
                  className="absolute inset-0 font-black opacity-65"
                  style={{
                    fontSize: '14rem',
                    fontWeight: 900,
                    transform: 'translateZ(20px)',
                    background: 'linear-gradient(220deg, transparent 0%, transparent 60%, rgba(210,210,210,0.5) 72%, rgba(235,235,235,0.7) 82%, rgba(250,250,250,0.9) 92%, rgba(255,255,255,1) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    backgroundSize: '200% 200%',
                    animation: 'liquidShine 6s ease-in-out infinite reverse',
                  }}
                >
                  &lt;/&gt;
                </div>
                
                <div 
                  className="absolute inset-0 font-black opacity-40"
                  style={{
                    fontSize: '14rem',
                    fontWeight: 900,
                    transform: 'translateZ(10px)',
                    background: 'repeating-linear-gradient(90deg, transparent 0px, rgba(255,255,255,0.5) 1px, transparent 2px, transparent 15px)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    backgroundSize: '80px 100%',
                    animation: 'ripple 3s linear infinite',
                  }}
                >
                  &lt;/&gt;
                </div>
              </div>
              
              <div 
                className="absolute top-full left-0 right-0 font-black blur-md"
                style={{
                  fontSize: '14rem',
                  fontWeight: 900,
                  transform: 'scaleY(-0.6) translateY(15px)',
                  background: 'linear-gradient(to bottom, rgba(140, 140, 140, 0.4), rgba(100, 100, 100, 0.25), rgba(80, 80, 80, 0.15), transparent)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 40%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 40%, transparent 100%)',
                }}
              >
                &lt;/&gt;
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="min-h-screen pt-32 px-6 flex items-center">
        <div className="max-w-5xl mx-auto w-full">
          <div className="bg-gradient-to-br from-slate-900/50 to-black/50 backdrop-blur-sm border border-indigo-500/30 rounded-2xl p-12 shadow-2xl shadow-indigo-500/10">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent mb-8">
              About Me
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-slate-800/30 rounded-xl p-6 border border-indigo-500/20">
                <Calendar className="w-8 h-8 text-indigo-400 mb-3" />
                <div className="text-sm text-gray-400">Age</div>
                <div className="text-2xl font-bold text-white">23</div>
              </div>
              <div className="bg-slate-800/30 rounded-xl p-6 border border-indigo-500/20">
                <GraduationCap className="w-8 h-8 text-indigo-400 mb-3" />
                <div className="text-sm text-gray-400">Education</div>
                <div className="text-2xl font-bold text-white">BE CS</div>
              </div>
              <div className="bg-slate-800/30 rounded-xl p-6 border border-indigo-500/20">
                <MapPin className="w-8 h-8 text-indigo-400 mb-3" />
                <div className="text-sm text-gray-400">Location</div>
                <div className="text-2xl font-bold text-white">Kerala, India</div>
              </div>
            </div>

            <div className="space-y-6 mb-8">
              <p className="text-xl text-gray-300 leading-relaxed">
                I'm a passionate Full Stack Developer specializing in Python Django and modern JavaScript frameworks. 
                I love building scalable web applications that solve real-world problems.
              </p>
              <p className="text-xl text-gray-300 leading-relaxed">
                With expertise in both frontend and backend development, I create seamless digital experiences 
                from database design to pixel-perfect user interfaces.
              </p>
            </div>

            <div className="pt-4">
              <h3 className="text-2xl font-bold text-indigo-400 mb-6">What I Do</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  'Develop robust backend systems using Python and Django',
                  'Design and build RESTful APIs for scalable applications',
                  'Create responsive user interfaces with React',
                  'Write clean, maintainable code following best practices'
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 group">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 group-hover:scale-150 transition-transform"></div>
                    <p className="text-gray-300 text-xs">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="min-h-screen pt-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <div
                key={i}
                className="bg-gradient-to-br from-slate-900/50 to-black/50 backdrop-blur-sm border border-indigo-500/30 rounded-xl overflow-hidden hover:border-indigo-400/60 transition-all duration-500"
              >
                <div className="relative h-48 overflow-hidden">
                 <img src={project.image}
                   alt={project.title}
                   className="absolute inset-0 w-full h-full object-cover"></img>
                </div>
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-indigo-300">{project.title}</h3>
                    <ExternalLink className="w-5 h-5 text-gray-400" />
                  </div>
                  <p className="text-gray-400 mb-4 text-sm">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, idx) => (
                      <span key={idx} className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/30 rounded-full text-xs text-indigo-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="pt-32 px-3 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden py-8">
            <div className="flex animate-marquee whitespace-nowrap">
              {[...skills, ...skills].map((skill, i) => (
            <div
            key={i}
            className="inline-flex items-center mx-8 bg-gradient-to-br from-slate-900/50 to-black/50 backdrop-blur-sm border border-indigo-500/30 rounded-2xl px-8 py-6 hover:border-indigo-400/60 transition-all duration-300 hover:scale-110 shrink-0"
          >
            <div className="w-16 h-16 mr-4 flex items-center justify-center rounded-lg p-3">
              <img
                src={skill.logo}
                alt={skill.name}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="text-2xl font-bold text-indigo-300">
              {skill.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>


      <section id="contact" className={`pt-20 px-6 pb-20 transition-all duration-1000 delay-200 ${visibleSections.has('contact') ? 'opacity-100' : 'opacity-0'}`}>
        <div className="max-w-2xl mx-auto flex flex-col justify-center min-h-[80vh]">
          <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent text-center">
            Get In Touch
          </h2>
          
          <div className="bg-gradient-to-br from-slate-900/50 to-black/50 backdrop-blur-sm border border-indigo-500/30 rounded-2xl p-8">
            <p className="text-gray-300 mb-8 text-lg">
              Have a project in mind or want to collaborate? Feel free to reach out!
            </p>
            
            <div className="space-y-6">
              <div>
                <label className="block text-indigo-300 mb-2 font-semibold">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Your Name"
                  className="w-full bg-slate-900/50 border border-indigo-500/30 rounded-lg px-6 py-4 text-white placeholder-gray-500 focus:border-indigo-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-indigo-300 mb-2 font-semibold">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="your.email@example.com"
                  className="w-full bg-slate-900/50 border border-indigo-500/30 rounded-lg px-6 py-4 text-white placeholder-gray-500 focus:border-indigo-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-indigo-300 mb-2 font-semibold">Message</label>
                <textarea
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Tell me about your project..."
                  className="w-full bg-slate-900/50 border border-indigo-500/30 rounded-lg px-6 py-4 text-white placeholder-gray-500 focus:border-indigo-400 focus:outline-none resize-none"
                />
              </div>
              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold py-4 rounded-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </div>

            <div className="mt-8 pt-8 border-t border-indigo-500/20">
              <div className="flex justify-center gap-6">
                <a href="https://github.com/Ajithku007" className="text-gray-400 hover:text-indigo-400 transition-colors">
                  <Github className="w-6 h-6" />
                </a>
                <a href="www.linkedin.com/in/ajith-k-u" className="text-gray-400 hover:text-indigo-400 transition-colors">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="mailto:ajithunnikrishnan@gmail.com" className="text-gray-400 hover:text-indigo-400 transition-colors">
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-gray-500 border-t border-indigo-500/20">
        <p>© 2026 Ajith K U. Crafted with React & Tailwind CSS</p>
      </footer>

      <style>{`
        @keyframes float {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) translateX(50px);
            opacity: 0;
          }
        }
        
        @keyframes liquidFlow {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        
        @keyframes liquidShine {
          0% {
            background-position: -200% 0%;
          }
          50% {
            background-position: 200% 100%;
          }
          100% {
            background-position: -200% 0%;
          }
        }
        
        @keyframes ripple {
          0% {
            background-position: 0 0;
          }
          100% {
            background-position: 80px 0;
          }
        }

        @keyframes marquee {
          from {
             transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @keyframes marquee-reverse {
          0% {
            transform: translateX(-33.333%);
          }
          100% {
            transform: translateX(0);
          }
        }

        .animate-marquee {
          animation: marquee 25s linear infinite;
        }

        .animate-marquee-reverse {
          animation: marquee-reverse 15s linear infinite;
        }

        .animate-marquee:hover,
        .animate-marquee-reverse:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}

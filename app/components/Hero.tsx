import { ArrowDown, Github, Linkedin, Mail, Download } from 'lucide-react';
import logoImg from '../../assets/android-chrome-512x512.png' 

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-400/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-4xl w-full text-center relative z-10">
        <div className="mb-8">
          <div className="w-36 h-36 mx-auto rounded-full bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white mb-6 shadow-2xl ring-4 ring-blue-100">
            <img
              src={logoImg}   
              alt="Vincent Ronoh Logo"
              className="w-32 h-32 rounded-full object-cover"
            />
          </div>
        </div>
        
        
        
        <h1 className="text-5xl md:text-7xl mb-6 text-gray-900 font-bold">
          Hi, I'm <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">Vincent Ronoh</span>
        </h1>
        
        <p className="text-2xl md:text-3xl text-gray-700 mb-6 font-medium">
          Data Analyst
        </p>
        
        <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Transforming complex data into actionable insights. Specialized in statistical analysis, 
          business intelligence, and data visualization with 4+ years of experience across diverse industries.
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('contact');
            }}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300 font-medium"
          >
            Get In Touch
          </a>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('projects');
            }}
            className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-xl hover:bg-blue-50 hover:shadow-lg hover:scale-105 transition-all duration-300 font-medium"
          >
            View My Work
          </a>
          <a
            href="https://drive.google.com/uc?export=download&id=12gckDqUnerPsJoDxSUYfTOMgK-bP7WeO"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button
              className="px-8 py-4 bg-white border-2 border-gray-300 text-gray-700 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 font-medium flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Download Resume
            </button>
          </a>
        </div>
        
        <div className="flex gap-6 justify-center">
          <a href="https://github.com/VincentRonoh?tab=repositories" target="_blank" rel="noopener noreferrer" className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-lg text-gray-700 hover:text-blue-600 hover:shadow-xl hover:scale-110 transition-all duration-300">
            <Github className="w-6 h-6" />
          </a>
          <a href="https://www.linkedin.com/in/vincenntt/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-lg text-gray-700 hover:text-blue-600 hover:shadow-xl hover:scale-110 transition-all duration-300">
            <Linkedin className="w-6 h-6" />
          </a>
          <a href="mailto:vince01rono@gmail.com" className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-lg text-gray-700 hover:text-blue-600 hover:shadow-xl hover:scale-110 transition-all duration-300">
            <Mail className="w-6 h-6" />
          </a>
        </div>
        
        <button 
          onClick={() => scrollToSection('about')}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-400 hover:text-blue-600 transition-colors animate-bounce"
        >
          <ArrowDown className="w-8 h-8" />
        </button>
      </div>
    </section>
  );
}
import { Github, Linkedin, Mail, Twitter, Heart, MapPin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 text-white py-16 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-600 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-600 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Vincent Ronoh
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Data Analyst specializing in turning complex data into actionable insights.
            </p>
            <div className="flex gap-4">
              <a
                href="https://github.com/VincentRonoh?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all hover:scale-110"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/vincenntt/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all hover:scale-110"
              >
                <Linkedin className="w-5 h-5" />
              </a>
  
              <a
                href="mailto:vince01rono@gmail.com"
                className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all hover:scale-110"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-xl font-semibold mb-6">Quick Links</h4>
            <div className="flex flex-col gap-3">
              <a href="#home" className="text-gray-400 hover:text-white transition-colors hover:translate-x-2 inline-block">
                Home
              </a>
              <a href="#about" className="text-gray-400 hover:text-white transition-colors hover:translate-x-2 inline-block">
                About
              </a>
              <a href="#skills" className="text-gray-400 hover:text-white transition-colors hover:translate-x-2 inline-block">
                Skills
              </a>
              <a href="#projects" className="text-gray-400 hover:text-white transition-colors hover:translate-x-2 inline-block">
                Projects
              </a>
              <a href="#contact" className="text-gray-400 hover:text-white transition-colors hover:translate-x-2 inline-block">
                Contact
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-xl font-semibold mb-6">Get In Touch</h4>
            <div className="space-y-3 text-gray-400">
              <p className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-blue-400" />
                <a href="mailto:vince01rono@gmail.com" className="hover:text-white transition-colors">
                  vince01rono@gmail.com
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-400" />
                Nairobi, Kenya
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-center md:text-left">
            © {currentYear} Vincent Ronoh. All rights reserved.
          </p>
          <p className="text-gray-400 flex items-center gap-2">
            Built with Love and React
          </p>
        </div>
      </div>
    </footer>
  );
}
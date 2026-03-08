import { Rocket, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950"></div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-teal-400 rounded-full animate-pulse delay-75"></div>
        <div className="absolute top-60 left-1/3 w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse delay-150"></div>
        <div className="absolute bottom-40 right-1/4 w-1 h-1 bg-blue-300 rounded-full animate-pulse delay-300"></div>
      </div>

      <nav className="relative z-10 px-6 py-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Rocket className="h-8 w-8 text-blue-400" />
            <span className="text-xl font-bold text-white">Space Tensor</span>
          </div>

          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('about')} className="text-gray-300 hover:text-blue-400 transition-colors">About</button>
            <button onClick={() => scrollToSection('technology')} className="text-gray-300 hover:text-blue-400 transition-colors">Technology</button>
            <button onClick={() => scrollToSection('features')} className="text-gray-300 hover:text-blue-400 transition-colors">Features</button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-300 hover:text-blue-400 transition-colors">Contact</button>
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 bg-slate-900/95 backdrop-blur-lg rounded-lg p-4">
            <button onClick={() => scrollToSection('about')} className="block w-full text-left py-2 text-gray-300 hover:text-blue-400 transition-colors">About</button>
            <button onClick={() => scrollToSection('technology')} className="block w-full text-left py-2 text-gray-300 hover:text-blue-400 transition-colors">Technology</button>
            <button onClick={() => scrollToSection('features')} className="block w-full text-left py-2 text-gray-300 hover:text-blue-400 transition-colors">Features</button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 text-gray-300 hover:text-blue-400 transition-colors">Contact</button>
          </div>
        )}
      </nav>

      <div className="relative z-10 flex-1 flex items-center justify-center px-6 pb-20">
        <div className="max-w-5xl text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Pioneering
            <span className="block mt-2 bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
              AI-Driven Space Solutions
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed">
            Sensor fusion, GNC simulators, and beyond—empowering CubeSats and satellites with intelligent autonomy
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection('technology')}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all hover:scale-105 shadow-lg shadow-blue-500/50"
            >
              Explore Technologies
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all hover:scale-105"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

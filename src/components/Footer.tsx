import { Rocket } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 px-6 md:px-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="flex items-center space-x-3">
            <Rocket className="h-6 w-6 text-blue-400" />
            <span className="text-lg font-bold text-white">Space Tensor Private Limited</span>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <div className="space-y-2">
              <button onClick={() => scrollToSection('about')} className="block text-gray-400 hover:text-blue-400 transition-colors">
                Home
              </button>
              <button onClick={() => scrollToSection('features')} className="block text-gray-400 hover:text-blue-400 transition-colors">
                About Us
              </button>
              <button onClick={() => scrollToSection('technology')} className="block text-gray-400 hover:text-blue-400 transition-colors">
                Technologies
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Connect</h4>
            <p className="text-gray-400">NDAs welcome</p>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Space Tensor | Pioneering autonomous space technology
          </p>
        </div>
      </div>
    </footer>
  );
}

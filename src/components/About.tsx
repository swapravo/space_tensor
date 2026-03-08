import { Target, Brain, Satellite } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="relative py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Space Tensor Private Limited fuses cutting-edge AI/ML with aerospace engineering to tackle real-world challenges in space tech. From India to orbit, we're building tools that make satellites smarter, safer, and more efficient.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-8 hover:border-blue-500/50 transition-all hover:transform hover:scale-105">
            <div className="bg-blue-500/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
              <Brain className="h-8 w-8 text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Sensor Fusion Mastery</h3>
            <p className="text-gray-400 leading-relaxed">
              Real-time data integration from IMUs, GPS, and star trackers using Kalman filters and ML for precise navigation
            </p>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-8 hover:border-cyan-500/50 transition-all hover:transform hover:scale-105">
            <div className="bg-cyan-500/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
              <Satellite className="h-8 w-8 text-cyan-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">GNC Simulator</h3>
            <p className="text-gray-400 leading-relaxed">
              High-fidelity Python/C++-powered simulations for CubeSat missions—test RL-enhanced guidance before launch
            </p>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-8 hover:border-teal-500/50 transition-all hover:transform hover:scale-105">
            <div className="bg-teal-500/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
              <Target className="h-8 w-8 text-teal-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Hardware Horizon</h3>
            <p className="text-gray-400 leading-relaxed">
              Scaling to LIDAR-equipped prototypes and "larger-than-life" defence projects. Coming soon.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-xl p-6 text-center">
            <div className="text-4xl font-bold text-blue-400 mb-2">5+ Years</div>
            <div className="text-gray-400">Combined Expertise</div>
          </div>
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-xl p-6 text-center">
            <div className="text-4xl font-bold text-cyan-400 mb-2">2</div>
            <div className="text-gray-400">Active Prototypes</div>
          </div>
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-xl p-6 text-center">
            <div className="text-4xl font-bold text-teal-400 mb-2">Targeting</div>
            <div className="text-gray-400">ISRO/DRDO Missions</div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-xl text-gray-300 mb-6">Ready to launch your next mission?</p>
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all hover:scale-105 shadow-lg shadow-blue-500/50"
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}

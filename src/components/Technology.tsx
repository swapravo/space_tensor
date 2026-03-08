import { Cpu, Network, Shield, Zap } from 'lucide-react';

export default function Technology() {
  return (
    <section id="technology" className="relative py-24 px-6 md:px-12 bg-slate-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Tech Stack for the Final Frontier
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            AI/ML, simulations, and fusion algorithms engineered for space resilience
          </p>
        </div>

        <div className="grid md:grid-cols-1 gap-8 mb-12 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-xl p-8">
            <div className="flex items-start space-x-4">
              <div className="bg-blue-500/10 p-3 rounded-lg flex-shrink-0">
                <Network className="h-6 w-6 text-blue-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-3">1. Sensor Fusion</h3>
                <p className="text-gray-400 mb-3">
                  Seamless integration of multi-modal data (IMU, GPS, cameras) via Extended Kalman Filters (EKF) and ML models. Handles noise, drift, and real-time constraints for CubeSat attitude estimation.
                </p>
                <div className="text-sm text-gray-500">
                  Key Features: Multi-sensor integration, noise filtering, real-time processing
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-xl p-8">
            <div className="flex items-start space-x-4">
              <div className="bg-cyan-500/10 p-3 rounded-lg flex-shrink-0">
                <Cpu className="h-6 w-6 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-3">2. GNC Simulator</h3>
                <p className="text-gray-400 mb-3">
                  Custom 6-DoF satellite dynamics. Supports RL agents (e.g., PPO) for autonomous maneuvering. Export trajectories to hardware-in-loop tests.
                </p>
                <div className="text-sm text-gray-500">
                  Key Features: Orbital mechanics, thruster modeling, fault injection
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-xl p-8">
            <div className="flex items-start space-x-4">
              <div className="bg-teal-500/10 p-3 rounded-lg flex-shrink-0">
                <Shield className="h-6 w-6 text-teal-400" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-3">3. AI/ML Framework</h3>
                <div className="space-y-2 text-gray-400 mb-3">
                  <p><strong className="text-white">Reinforcement Learning:</strong> Stable-Baselines3 for guidance policies</p>
                  <p><strong className="text-white">Classical Control:</strong> PID + MPC hybrids</p>
                  <p><strong className="text-white">Hardware Prep:</strong> ROS2 integration for LIDAR/IMU prototypes</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8 mb-12">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Tech Stack</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-blue-500/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Cpu className="h-8 w-8 text-blue-400" />
              </div>
              <h4 className="text-white font-semibold mb-1">Languages</h4>
              <p className="text-sm text-gray-400">Python, C++, Rust</p>
            </div>
            <div className="text-center">
              <div className="bg-cyan-500/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Network className="h-8 w-8 text-cyan-400" />
              </div>
              <h4 className="text-white font-semibold mb-1">Libraries</h4>
              <p className="text-sm text-gray-400">NumPy, SciPy, PyTorch, FilterPy</p>
            </div>
            <div className="text-center">
              <div className="bg-teal-500/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Zap className="h-8 w-8 text-teal-400" />
              </div>
              <h4 className="text-white font-semibold mb-1">Tools</h4>
              <p className="text-sm text-gray-400">MATLAB/Simulink, Gazebo</p>
            </div>
            <div className="text-center">
              <div className="bg-green-500/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Shield className="h-8 w-8 text-green-400" />
              </div>
              <h4 className="text-white font-semibold mb-1">Standards</h4>
              <p className="text-sm text-gray-400">CCSDS for space protocols</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/30 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Future Tech</h3>
          <p className="text-gray-300 text-lg">
            Scaling to edge AI on radiation-hardened chips for defence swarms and hypersonic vehicles
          </p>
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all hover:scale-105 shadow-lg shadow-blue-500/50"
          >
            Integrate Our Tech Into Your Mission
          </button>
        </div>
      </div>
    </section>
  );
}

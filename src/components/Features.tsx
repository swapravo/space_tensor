import { Users, Calendar, MapPin } from 'lucide-react';

export default function Features() {
  const team = [
    { name: 'Himadri Dey', role: 'Chief Strategist & MD' },
    { name: 'Raunaq Dey', role: 'Founder & CEO' },
    { name: 'Tathagata Marik', role: 'Co-Founder & CTO' },
    { name: 'Anirban Paul', role: 'Co-Founder & COO' },
  ];

  const whyUs = [
    'Deep roots in Indian academia and space tech',
    'Agile startup speed with PhD-level rigor',
    'Proven prototypes ready for collaboration',
  ];

  return (
    <section id="features" className="relative py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Innovating from India to the Stars
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Space Tensor: Where AI meets aerospace ambition
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-3xl font-bold text-white mb-6">Our Story</h3>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Founded in 2025 by like-minded innovators, Space Tensor Private Limited - pioneers AI-Driven Multi-Domain Solutions. Based at Kolkata, we specialize in AI/ML applications for space, defence and relevant industries.
              </p>
              <p>
                Our journey started with rule-based and RL-enhanced models for sensor fusion, evolving into full GNC simulators. Today, we're gearing up for hardware deployments and transformative projects that redefine satellite autonomy.
              </p>
            </div>
          </div>

          <div>
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-xl p-8">
              <h4 className="text-2xl font-bold text-white mb-4">Mission & Vision</h4>
              <div className="space-y-4">
                <div>
                  <h5 className="text-blue-400 font-semibold mb-2">Mission</h5>
                  <p className="text-gray-400">
                    Deliver robust, scalable AI solutions for CubeSat GNC, reducing mission risks through simulation and fusion tech
                  </p>
                </div>
                <div>
                  <h5 className="text-cyan-400 font-semibold mb-2">Vision</h5>
                  <p className="text-gray-400">
                    Power India's space economy with autonomous systems for defence, exploration, and beyond
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white mb-8 text-center">Roadmap Timeline</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/30 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <Calendar className="h-6 w-6 text-blue-400" />
                <h4 className="text-xl font-bold text-white">2026-27</h4>
              </div>
              <p className="text-gray-300">Sensor fusion apps + GNC simulator (Python/Rust stack)</p>
            </div>
            <div className="bg-gradient-to-br from-cyan-500/10 to-teal-500/10 border border-cyan-500/30 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <Calendar className="h-6 w-6 text-cyan-400" />
                <h4 className="text-xl font-bold text-white">2027-28</h4>
              </div>
              <p className="text-gray-300">Hardware integration (LIDAR, sensors)</p>
            </div>
            <div className="bg-gradient-to-br from-teal-500/10 to-green-500/10 border border-teal-500/30 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <Calendar className="h-6 w-6 text-teal-400" />
                <h4 className="text-xl font-bold text-white">2028+</h4>
              </div>
              <p className="text-gray-300">Larger-than-life projects—swarm intelligence, hypersonic guidance</p>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white mb-8 text-center">Team Spotlight</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div key={index} className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 text-center hover:border-blue-500/50 transition-all hover:transform hover:scale-105">
                <div className="bg-blue-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-blue-400" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{member.name}</h4>
                <p className="text-sm text-gray-400">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-xl p-8 mb-12">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Why Us?</h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {whyUs.map((item, index) => (
              <div key={index} className="flex items-center gap-3 bg-slate-900/50 rounded-lg p-4">
                <div className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0"></div>
                <p className="text-gray-300">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <p className="text-xl text-gray-300 mb-6">Join our mission</p>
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

import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export default function Contact() {

  return (
    <section id="contact" className="relative py-24 px-6 md:px-12 bg-slate-900/30">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Let's Launch Together
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Collaborate on sensor fusion, sims, or custom space projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Send Us a Message</h3>
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center text-center h-full min-h-[300px]">
              <div className="bg-blue-500/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Mail className="h-8 w-8 text-blue-400" />
              </div>
              <p className="text-gray-300 mb-8 text-lg">
                Connect with the team here
              </p>
              <a
                href="https://tally.so/r/rjK6Qv"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-300"
              >
                <span>Open Contact Form</span>
                <ExternalLink className="w-5 h-5 ml-2" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Contact Details</h3>
            <div className="space-y-6">
              <a
                href="mailto:spacetensor001@gmail.com"
                className="flex items-start gap-4 bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-xl p-6 hover:border-blue-500/50 transition-all hover:scale-105 group"
              >
                <div className="bg-blue-500/10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/20 transition-colors">
                  <Mail className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-1">Email</h4>
                  <p className="text-gray-400 break-all">spacetensor001@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+919748038141"
                className="flex items-start gap-4 bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-xl p-6 hover:border-cyan-500/50 transition-all hover:scale-105 group"
              >
                <div className="bg-cyan-500/10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-500/20 transition-colors">
                  <Phone className="h-6 w-6 text-cyan-400" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-1">Phone</h4>
                  <p className="text-gray-400">+91-9748038141</p>
                </div>
              </a>

              <div className="flex items-start gap-4 bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-xl p-6">
                <div className="bg-teal-500/10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-teal-400" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-1">Location</h4>
                  <p className="text-gray-400">Kolkata, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

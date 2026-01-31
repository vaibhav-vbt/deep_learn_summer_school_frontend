import { Mail, Phone, MapPin, ExternalLink, Clock, Calendar } from "lucide-react";

export default function Contact() {
  const coordinators = [
    { name: 'Dr. Rakesh Kumar Sanodiya', role: 'Coordinator', email: 'rakesh.s@iiitdmj.ac.in' },
    { name: 'Dr. Ranjeet Kumar Ranjan', role: 'Co-Coordinator', email: 'ranjeet@iiitdmj.ac.in' }
  ];

  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')]" />

      {/* Glowing Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-400 text-sm font-medium">
            📧 Get in Touch
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
            <span className="text-white">Contact</span>{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Us
            </span>
          </h1>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Have questions? We're here to help you on your deep learning journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Program Coordinators */}
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              Program Coordinators
            </h3>
            <div className="space-y-4">
              {coordinators.map((person, idx) => (
                <div key={idx} className="bg-white/5 rounded-xl p-5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all">
                  <h4 className="text-lg font-semibold text-white mb-1">{person.name}</h4>
                  <p className="text-blue-400 text-sm mb-2">{person.role}</p>
                  <a href={`mailto:${person.email}`} className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm">
                    <Mail className="w-4 h-4" />
                    {person.email}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Details */}
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                <Phone className="w-5 h-5 text-white" />
              </div>
              Get in Touch
            </h3>
            <div className="space-y-4">
              <a href="mailto:rakesh.s@iiitdmj.ac.in" className="flex items-center gap-4 bg-white/5 rounded-xl p-5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-white/60 mb-1">Email</p>
                  <p className="text-white font-medium group-hover:text-blue-400 transition-colors">rakesh.s@iiitdmj.ac.in</p>
                </div>
                <ExternalLink className="w-4 h-4 text-white/40 ml-auto" />
              </a>

              <a href="tel:+918770120278" className="flex items-center gap-4 bg-white/5 rounded-xl p-5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-white/60 mb-1">Phone</p>
                  <p className="text-white font-medium group-hover:text-green-400 transition-colors">+91 8770120278</p>
                </div>
                <ExternalLink className="w-4 h-4 text-white/40 ml-auto" />
              </a>

              <div className="flex items-start gap-4 bg-white/5 rounded-xl p-5 border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-white/60 mb-1">Address</p>
                  <p className="text-white font-medium">PDPM IIITDM Jabalpur</p>
                  <p className="text-white/60 text-sm">Dumna Airport Road, Jabalpur 482005, MP, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Office Hours */}
        <div className="mt-8 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Clock className="w-6 h-6 text-yellow-400" />
            <h3 className="text-xl font-bold text-white">Office Hours</h3>
          </div>
          <p className="text-white/60">Monday - Friday: 9:00 AM - 5:00 PM IST</p>
          <p className="text-white/40 text-sm mt-2">Response time: Within 24-48 hours</p>
        </div>
      </div>
    </div>
  );
}
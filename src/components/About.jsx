import { Calendar, Clock, Users, CheckCircle, Award, BookOpen, Briefcase, GraduationCap, Zap, Target } from 'lucide-react';

const About = () => {
  const features = [
    { icon: BookOpen, title: 'Comprehensive Curriculum', desc: 'Foundational to advanced deep learning topics', color: 'from-blue-500 to-cyan-500' },
    { icon: Zap, title: 'Hands-on Training', desc: 'Real projects with TensorFlow & PyTorch', color: 'from-purple-500 to-pink-500' },
    { icon: Users, title: 'Expert-Led Sessions', desc: 'Industry and academia professionals', color: 'from-orange-500 to-red-500' },
    { icon: Target, title: 'Capstone Project', desc: 'Real-world application development', color: 'from-green-500 to-emerald-500' },
    { icon: Award, title: 'Certificate', desc: 'Official certificate from IIITDM Jabalpur', color: 'from-yellow-500 to-orange-500' },
    { icon: Briefcase, title: 'Career Opportunities', desc: 'Internship & industry connections', color: 'from-indigo-500 to-purple-500' }
  ];

  const audiences = [
    { icon: GraduationCap, title: 'Students & Researchers', desc: 'Build AI expertise and advance your career' },
    { icon: BookOpen, title: 'Faculty & Academicians', desc: 'Integrate deep learning into teaching' },
    { icon: Briefcase, title: 'Industry Professionals', desc: 'Leverage AI for business innovation' }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

      {/* Glowing Orbs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 py-24">
        {/* Header Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/80 text-sm">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Registrations Open for 2025
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6">
            <span className="text-white">2nd Summer School on</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              Deep Learning
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-white/70 mb-8 max-w-3xl mx-auto">
            Shaping the Future of Artificial Intelligence
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-white">
              <Calendar className="w-5 h-5 text-blue-400" />
              <span className="font-medium">4 Weeks • 5 Days/Week</span>
            </div>
            <div className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-white">
              <Clock className="w-5 h-5 text-purple-400" />
              <span className="font-medium">6 Hours Daily (Theory + Practical)</span>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-400/30 text-green-400 font-medium">
            🌐 Online Mode • Join from Anywhere
          </div>
        </div>

        {/* About Section */}
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 md:p-12 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            About the Program
          </h2>
          <p className="text-lg text-white/70 leading-relaxed">
            The 2nd Summer School on Deep Learning, organized by <span className="text-blue-400 font-semibold">IIITDM Jabalpur</span>,
            is a month-long immersive program designed to provide a comprehensive understanding of deep learning and its real-world applications.
            This program brings together <span className="text-purple-400 font-semibold">leading experts, researchers, and industry professionals</span> to
            deliver high-quality lectures and hands-on sessions, ensuring a practical, skill-driven learning experience.
          </p>
        </div>

        {/* Features Grid */}
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
          What You'll <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Get</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/10"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-white/60">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Who Should Attend */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Who Should <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Attend?</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Whether you're a student, researcher, or working professional, this program is designed for you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {audiences.map((audience, index) => (
            <div
              key={index}
              className="relative group bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8 text-center hover:border-blue-400/30 transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <audience.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{audience.title}</h3>
              <p className="text-white/60">{audience.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
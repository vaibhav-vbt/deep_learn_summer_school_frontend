import { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, Clock, Calendar, Users, Loader, BookOpen, Code } from 'lucide-react';
import { scheduleService } from '../services/scheduleService';

const Schedule = () => {
  const [expandedWeek, setExpandedWeek] = useState(1);
  const [schedule, setSchedule] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchedule();
  }, []);

  const fetchSchedule = async () => {
    try {
      const response = await scheduleService.getSchedule();
      if (response.success) {
        setSchedule(response.data);
      }
    } catch (err) {
      console.error('Failed to fetch schedule:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
        <Loader className="w-12 h-12 animate-spin text-blue-500" />
      </div>
    );
  }

  // Fallback data if no schedule in DB
  const fallbackWeeks = [
    {
      week: 1, title: "Foundations of Deep Learning", objective: "Build mathematical and practical foundation", speakers: ["Prof. Sumantra Dutta Roy"], days: [
        { day: 1, theory: { title: "Introduction to DL", topics: ["What is Deep Learning?", "History and applications"] }, practical: { title: "Environment Setup", topics: ["Python, TensorFlow, PyTorch"] } },
        { day: 2, theory: { title: "Mathematics for DL", topics: ["Linear Algebra, Calculus"] }, practical: { title: "NumPy & Pandas", topics: ["Data manipulation basics"] } }
      ]
    },
    { week: 2, title: "Core Architectures", objective: "CNN, RNN, and modern architectures", speakers: ["Dr. Shiv Ram Dubey"], days: [] },
    { week: 3, title: "Advanced Topics", objective: "Transformers, LLMs, Diffusion Models", speakers: ["Dr. M. Tanveer"], days: [] },
    { week: 4, title: "Capstone Projects", objective: "Real-world application development", speakers: ["Dr. Rakesh Kumar"], days: [] }
  ];

  const weeks = schedule?.weeks || fallbackWeeks;

  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')]" />

      {/* Glowing Effects */}
      <div className="absolute top-40 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-purple-500/10 border border-purple-400/20 text-purple-400 text-sm font-medium">
            📅 4-Week Intensive Program
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
            <span className="text-white">Program</span>{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400">
              Schedule
            </span>
          </h1>

          {schedule && (
            <p className="text-lg text-white/60 mb-8">
              {formatDate(schedule.startDate)} — {formatDate(schedule.endDate)}
            </p>
          )}

          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white">
              <Calendar className="w-5 h-5 text-purple-400" />
              <span>{schedule?.duration || '4 Weeks (5 Days/Week)'}</span>
            </div>
            <div className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white">
              <Clock className="w-5 h-5 text-pink-400" />
              <span>{schedule?.dailyHours || '3h Theory + 3h Practical'}</span>
            </div>
          </div>
        </div>

        {/* Week Cards */}
        <div className="space-y-4">
          {weeks.map((weekData) => (
            <div
              key={weekData.week}
              className="group bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden hover:border-white/20 transition-all"
            >
              {/* Week Header */}
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left"
                onClick={() => setExpandedWeek(expandedWeek === weekData.week ? null : weekData.week)}
              >
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-purple-500/25">
                    {weekData.week}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Week {weekData.week}: {weekData.title}
                    </h3>
                    <p className="text-white/50 text-sm mt-1">{weekData.objective}</p>
                  </div>
                </div>
                <div className={`p-2 rounded-lg bg-white/5 transition-transform duration-300 ${expandedWeek === weekData.week ? 'rotate-180' : ''}`}>
                  <ChevronDown className="w-5 h-5 text-white/60" />
                </div>
              </button>

              {/* Expanded Content */}
              {expandedWeek === weekData.week && weekData.days?.length > 0 && (
                <div className="px-6 pb-6 border-t border-white/10">
                  {/* Speakers */}
                  {weekData.speakers?.length > 0 && (
                    <div className="py-4 flex items-center gap-3 flex-wrap">
                      <Users className="w-5 h-5 text-purple-400" />
                      <span className="text-white/60">Speakers:</span>
                      {weekData.speakers.map((speaker, idx) => (
                        <span key={idx} className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-lg text-sm font-medium">
                          {speaker}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Days */}
                  <div className="grid gap-4 mt-4">
                    {weekData.days.map((day) => (
                      <div key={day.day} className="bg-white/5 rounded-xl p-5 border border-white/5">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-sm font-bold">
                            Day {day.day}
                          </span>
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                          {/* Theory */}
                          <div className="bg-emerald-500/10 rounded-xl p-4 border border-emerald-400/20">
                            <div className="flex items-center gap-2 mb-3">
                              <BookOpen className="w-5 h-5 text-emerald-400" />
                              <h5 className="font-semibold text-emerald-300">Theory</h5>
                            </div>
                            <p className="text-white font-medium mb-2">{day.theory?.title}</p>
                            <ul className="text-sm text-white/60 space-y-1">
                              {day.theory?.topics?.map((topic, idx) => (
                                <li key={idx}>• {topic}</li>
                              ))}
                            </ul>
                          </div>
                          {/* Practical */}
                          <div className="bg-orange-500/10 rounded-xl p-4 border border-orange-400/20">
                            <div className="flex items-center gap-2 mb-3">
                              <Code className="w-5 h-5 text-orange-400" />
                              <h5 className="font-semibold text-orange-300">Practical</h5>
                            </div>
                            <p className="text-white font-medium mb-2">{day.practical?.title}</p>
                            <ul className="text-sm text-white/60 space-y-1">
                              {day.practical?.topics?.map((topic, idx) => (
                                <li key={idx}>• {topic}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Schedule;
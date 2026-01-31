import { useState, useEffect } from 'react';
import { announcementService } from '../services/announcementService';
import { Bell, AlertTriangle, Info, Loader, Megaphone } from 'lucide-react';

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const response = await announcementService.getAnnouncements();
      if (response.success) setAnnouncements(response.data);
    } catch (err) {
      console.error('Failed to fetch announcements:', err);
    } finally {
      setLoading(false);
    }
  };

  const getPriorityConfig = (priority) => {
    switch (priority) {
      case 'urgent':
        return { bg: 'from-red-500/20 to-red-600/10', border: 'border-red-400/30', icon: AlertTriangle, iconColor: 'text-red-400', badge: 'bg-red-500/20 text-red-400' };
      case 'important':
        return { bg: 'from-yellow-500/20 to-orange-500/10', border: 'border-yellow-400/30', icon: Bell, iconColor: 'text-yellow-400', badge: 'bg-yellow-500/20 text-yellow-400' };
      default:
        return { bg: 'from-blue-500/20 to-cyan-500/10', border: 'border-blue-400/30', icon: Info, iconColor: 'text-blue-400', badge: 'bg-blue-500/20 text-blue-400' };
    }
  };

  if (loading) {
    return (
      <div className="py-8 flex justify-center">
        <Loader className="w-6 h-6 animate-spin text-blue-500" />
      </div>
    );
  }

  if (announcements.length === 0) return null;

  return (
    <section className="py-12 bg-gradient-to-b from-black via-slate-900/50 to-transparent">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-center gap-3 mb-8">
          <Megaphone className="w-6 h-6 text-yellow-400" />
          <h2 className="text-2xl font-bold text-white">Latest Announcements</h2>
        </div>

        <div className="space-y-4">
          {announcements.map((announcement) => {
            const config = getPriorityConfig(announcement.priority);
            const Icon = config.icon;
            return (
              <div
                key={announcement._id}
                className={`relative overflow-hidden rounded-2xl border ${config.border} bg-gradient-to-r ${config.bg} backdrop-blur-xl p-5 hover:scale-[1.02] transition-all duration-300`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl bg-white/5 ${config.iconColor}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h3 className="font-bold text-white">{announcement.title}</h3>
                      <span className={`px-2 py-0.5 text-xs rounded-full capitalize ${config.badge}`}>
                        {announcement.priority}
                      </span>
                    </div>
                    <p className="text-white/70">{announcement.content}</p>
                    <p className="text-sm text-white/40 mt-2">
                      {new Date(announcement.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Announcements;

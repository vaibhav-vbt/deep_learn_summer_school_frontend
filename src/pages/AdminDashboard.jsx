import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { registrationService } from '../services/registrationService';
import { speakerService } from '../services/speakerService';
import { announcementService } from '../services/announcementService';
import { scheduleService } from '../services/scheduleService';
import { testimonialService } from '../services/testimonialService';
import { toast } from 'react-toastify';
import {
  Home, LogOut, Users, Mic2, Megaphone, Calendar, MessageSquare,
  ChevronLeft, ChevronRight, Check, X, Eye,
  Search, Loader, Plus, Edit, Trash2, Save
} from 'lucide-react';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('registrations');
  const [loading, setLoading] = useState(true);

  // Registrations state
  const [registrations, setRegistrations] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [filters, setFilters] = useState({ status: '', search: '' });

  // Speakers state
  const [speakers, setSpeakers] = useState([]);

  // Announcements state
  const [announcements, setAnnouncements] = useState([]);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState(null);
  const [announcementForm, setAnnouncementForm] = useState({ title: '', content: '', priority: 'normal', isActive: true });

  // Testimonials state
  const [testimonials, setTestimonials] = useState([]);
  const [showTestimonialModal, setShowTestimonialModal] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const [testimonialForm, setTestimonialForm] = useState({ name: '', role: '', institution: '', year: new Date().getFullYear(), feedback: '', rating: 5, isActive: true });

  // Speakers modal state
  const [showSpeakerModal, setShowSpeakerModal] = useState(false);
  const [editingSpeaker, setEditingSpeaker] = useState(null);
  const [speakerForm, setSpeakerForm] = useState({ name: '', role: '', institution: '', topic: '', bio: '', imageUrl: '', order: 0 });

  // Modal state
  const [selectedRegistration, setSelectedRegistration] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  useEffect(() => {
    if (activeTab === 'registrations') fetchRegistrations();
    else if (activeTab === 'speakers') fetchSpeakers();
    else if (activeTab === 'announcements') fetchAnnouncements();
    else if (activeTab === 'testimonials') fetchTestimonials();
  }, [activeTab, pagination.page, filters.status]);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (activeTab === 'registrations') fetchRegistrations();
    }, 500);
    return () => clearTimeout(timer);
  }, [filters.search]);

  const fetchRegistrations = async () => {
    setLoading(true);
    try {
      const response = await registrationService.getAllRegistrations({
        page: pagination.page,
        limit: 10,
        status: filters.status || undefined,
        search: filters.search || undefined
      });
      if (response.success) {
        setRegistrations(response.data);
        setPagination(response.pagination);
      }
    } catch (err) {
      toast.error('Failed to fetch registrations');
    } finally {
      setLoading(false);
    }
  };

  const fetchSpeakers = async () => {
    setLoading(true);
    try {
      const response = await speakerService.getSpeakers();
      if (response.success) setSpeakers(response.data);
    } catch (err) {
      toast.error('Failed to fetch speakers');
    } finally {
      setLoading(false);
    }
  };

  const fetchAnnouncements = async () => {
    setLoading(true);
    try {
      const response = await announcementService.getAllAnnouncementsAdmin();
      if (response.success) setAnnouncements(response.data);
    } catch (err) {
      toast.error('Failed to fetch announcements');
    } finally {
      setLoading(false);
    }
  };

  const fetchTestimonials = async () => {
    setLoading(true);
    try {
      const response = await testimonialService.getAllTestimonials();
      if (response.success) setTestimonials(response.data);
    } catch (err) {
      toast.error('Failed to fetch testimonials');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await registrationService.updateStatus(id, status);
      toast.success(`Registration ${status}`);
      fetchRegistrations();
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  // Announcement handlers
  const handleSaveAnnouncement = async () => {
    try {
      if (editingAnnouncement) {
        await announcementService.updateAnnouncement(editingAnnouncement._id, announcementForm);
        toast.success('Announcement updated');
      } else {
        await announcementService.createAnnouncement(announcementForm);
        toast.success('Announcement created');
      }
      setShowAnnouncementModal(false);
      setEditingAnnouncement(null);
      setAnnouncementForm({ title: '', content: '', priority: 'normal', isActive: true });
      fetchAnnouncements();
    } catch (err) {
      toast.error('Failed to save announcement');
    }
  };

  const handleDeleteAnnouncement = async (id) => {
    if (window.confirm('Delete this announcement?')) {
      try {
        await announcementService.deleteAnnouncement(id);
        toast.success('Announcement deleted');
        fetchAnnouncements();
      } catch (err) {
        toast.error('Failed to delete');
      }
    }
  };

  // Testimonial handlers
  const handleSaveTestimonial = async () => {
    try {
      if (editingTestimonial) {
        await testimonialService.updateTestimonial(editingTestimonial._id, testimonialForm);
        toast.success('Testimonial updated');
      } else {
        await testimonialService.createTestimonial(testimonialForm);
        toast.success('Testimonial created');
      }
      setShowTestimonialModal(false);
      setEditingTestimonial(null);
      setTestimonialForm({ name: '', role: '', institution: '', year: new Date().getFullYear(), feedback: '', rating: 5, isActive: true });
      fetchTestimonials();
    } catch (err) {
      toast.error('Failed to save testimonial');
    }
  };

  const handleDeleteTestimonial = async (id) => {
    if (window.confirm('Delete this testimonial?')) {
      try {
        await testimonialService.deleteTestimonial(id);
        toast.success('Testimonial deleted');
        fetchTestimonials();
      } catch (err) {
        toast.error('Failed to delete');
      }
    }
  };

  // Speaker handlers
  const handleSaveSpeaker = async () => {
    try {
      if (editingSpeaker) {
        await speakerService.updateSpeaker(editingSpeaker._id, speakerForm);
        toast.success('Speaker updated');
      } else {
        await speakerService.createSpeaker(speakerForm);
        toast.success('Speaker added');
      }
      setShowSpeakerModal(false);
      setEditingSpeaker(null);
      setSpeakerForm({ name: '', role: '', institution: '', topic: '', bio: '', imageUrl: '', order: 0 });
      fetchSpeakers();
    } catch (err) {
      toast.error('Failed to save speaker');
    }
  };

  const handleDeleteSpeaker = async (id) => {
    if (window.confirm('Delete this speaker?')) {
      try {
        await speakerService.deleteSpeaker(id);
        toast.success('Speaker deleted');
        fetchSpeakers();
      } catch (err) {
        toast.error('Failed to delete');
      }
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out');
    navigate('/');
  };

  const getStatusBadge = (status) => {
    const styles = { pending: 'bg-yellow-100 text-yellow-800', approved: 'bg-green-100 text-green-800', rejected: 'bg-red-100 text-red-800' };
    return styles[status] || styles.pending;
  };

  const tabs = [
    { id: 'registrations', label: 'Registrations', icon: Users },
    { id: 'speakers', label: 'Speakers', icon: Mic2 },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
    { id: 'testimonials', label: 'Feedback', icon: MessageSquare },
    { id: 'schedule', label: 'Schedule', icon: Calendar }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
                <Home className="w-5 h-5" />
                <span className="hidden sm:inline">Home</span>
              </Link>
              <span className="text-gray-300">|</span>
              <span className="text-xl font-bold text-gray-900">Admin Dashboard</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600 hidden sm:inline">{user?.name}</span>
              <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg">
                <LogOut className="w-5 h-5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="bg-white rounded-lg shadow mb-6 overflow-x-auto">
          <div className="flex border-b min-w-max">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors whitespace-nowrap ${activeTab === tab.id ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'
                  }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader className="w-8 h-8 animate-spin text-blue-600" />
          </div>
        ) : (
          <>
            {/* Registrations Tab */}
            {activeTab === 'registrations' && (
              <div className="bg-white rounded-lg shadow">
                <div className="p-4 border-b flex flex-wrap gap-4 items-center">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search by name or email..."
                      value={filters.search}
                      onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                      className="w-full pl-10 pr-4 py-2 border rounded-lg"
                    />
                  </div>
                  <select
                    value={filters.status}
                    onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                    className="px-4 py-2 border rounded-lg"
                  >
                    <option value="">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Institute</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fee</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {registrations.map((reg) => (
                        <tr key={reg._id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="font-medium text-gray-900">{reg.user?.name}</div>
                            <div className="text-sm text-gray-500">{reg.user?.email}</div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">{reg.affiliation}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">₹{reg.registrationFeeAmount}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 text-xs rounded-full capitalize ${getStatusBadge(reg.status)}`}>{reg.status}</span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <button onClick={() => { setSelectedRegistration(reg); setShowDetailModal(true); }} className="p-2 text-gray-400 hover:text-blue-600" title="View"><Eye className="w-5 h-5" /></button>
                              {reg.status === 'pending' && (
                                <>
                                  <button onClick={() => handleStatusUpdate(reg._id, 'approved')} className="p-2 text-gray-400 hover:text-green-600" title="Approve"><Check className="w-5 h-5" /></button>
                                  <button onClick={() => handleStatusUpdate(reg._id, 'rejected')} className="p-2 text-gray-400 hover:text-red-600" title="Reject"><X className="w-5 h-5" /></button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {pagination.pages > 1 && (
                  <div className="px-6 py-4 border-t flex items-center justify-between">
                    <span className="text-sm text-gray-600">Page {pagination.page} of {pagination.pages}</span>
                    <div className="flex items-center gap-2">
                      <button onClick={() => setPagination({ ...pagination, page: pagination.page - 1 })} disabled={pagination.page === 1} className="p-2 border rounded disabled:opacity-50"><ChevronLeft className="w-5 h-5" /></button>
                      <button onClick={() => setPagination({ ...pagination, page: pagination.page + 1 })} disabled={pagination.page === pagination.pages} className="p-2 border rounded disabled:opacity-50"><ChevronRight className="w-5 h-5" /></button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Speakers Tab */}
            {activeTab === 'speakers' && (
              <div className="bg-white rounded-lg shadow">
                <div className="p-4 border-b flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Manage Speakers ({speakers.length})</h3>
                  <button onClick={() => { setEditingSpeaker(null); setSpeakerForm({ name: '', role: '', institution: '', topic: '', bio: '', imageUrl: '', order: 0 }); setShowSpeakerModal(true); }} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    <Plus className="w-5 h-5" /> Add Speaker
                  </button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
                  {speakers.length === 0 ? (
                    <p className="col-span-full p-8 text-center text-gray-500">No speakers yet</p>
                  ) : speakers.map((speaker) => (
                    <div key={speaker._id} className="border rounded-lg p-4 hover:shadow-md transition-shadow relative group">
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                        <button onClick={() => { setEditingSpeaker(speaker); setSpeakerForm({ name: speaker.name, role: speaker.role, institution: speaker.institution, topic: speaker.topic, bio: speaker.bio || '', imageUrl: speaker.imageUrl || '', order: speaker.order || 0 }); setShowSpeakerModal(true); }} className="p-1.5 bg-white rounded shadow hover:bg-blue-50 text-gray-500 hover:text-blue-600"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => handleDeleteSpeaker(speaker._id)} className="p-1.5 bg-white rounded shadow hover:bg-red-50 text-gray-500 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                      </div>
                      <h4 className="font-semibold text-gray-900">{speaker.name}</h4>
                      <p className="text-sm text-gray-600">{speaker.role}</p>
                      <p className="text-sm text-gray-500">{speaker.institution}</p>
                      <p className="mt-2 text-sm text-blue-600">{speaker.topic}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Announcements Tab */}
            {activeTab === 'announcements' && (
              <div className="bg-white rounded-lg shadow">
                <div className="p-4 border-b flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Announcements</h3>
                  <button onClick={() => { setEditingAnnouncement(null); setAnnouncementForm({ title: '', content: '', priority: 'normal', isActive: true }); setShowAnnouncementModal(true); }} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    <Plus className="w-5 h-5" /> Add
                  </button>
                </div>
                <div className="divide-y">
                  {announcements.length === 0 ? (
                    <p className="p-8 text-center text-gray-500">No announcements yet</p>
                  ) : announcements.map((ann) => (
                    <div key={ann._id} className="p-4 hover:bg-gray-50 flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold">{ann.title}</h4>
                          <span className={`px-2 py-0.5 text-xs rounded capitalize ${ann.priority === 'urgent' ? 'bg-red-100 text-red-700' : ann.priority === 'important' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'}`}>{ann.priority}</span>
                          {!ann.isActive && <span className="px-2 py-0.5 text-xs bg-gray-200 text-gray-600 rounded">Inactive</span>}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{ann.content}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => { setEditingAnnouncement(ann); setAnnouncementForm({ title: ann.title, content: ann.content, priority: ann.priority, isActive: ann.isActive }); setShowAnnouncementModal(true); }} className="p-2 text-gray-400 hover:text-blue-600"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => handleDeleteAnnouncement(ann._id)} className="p-2 text-gray-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Testimonials Tab */}
            {activeTab === 'testimonials' && (
              <div className="bg-white rounded-lg shadow">
                <div className="p-4 border-b flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Previous Attendee Feedback</h3>
                  <button onClick={() => { setEditingTestimonial(null); setTestimonialForm({ name: '', role: '', institution: '', year: new Date().getFullYear(), feedback: '', rating: 5, isActive: true }); setShowTestimonialModal(true); }} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    <Plus className="w-5 h-5" /> Add Feedback
                  </button>
                </div>
                <div className="divide-y">
                  {testimonials.length === 0 ? (
                    <p className="p-8 text-center text-gray-500">No feedback yet</p>
                  ) : testimonials.map((t) => (
                    <div key={t._id} className="p-4 hover:bg-gray-50 flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold">{t.name}</h4>
                          <span className="text-sm text-gray-500">({t.year})</span>
                          {!t.isActive && <span className="px-2 py-0.5 text-xs bg-gray-200 text-gray-600 rounded">Hidden</span>}
                        </div>
                        <p className="text-sm text-gray-600">{t.role}, {t.institution}</p>
                        <p className="text-sm text-gray-700 mt-2 italic">"{t.feedback}"</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => { setEditingTestimonial(t); setTestimonialForm({ name: t.name, role: t.role, institution: t.institution, year: t.year, feedback: t.feedback, rating: t.rating, isActive: t.isActive }); setShowTestimonialModal(true); }} className="p-2 text-gray-400 hover:text-blue-600"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => handleDeleteTestimonial(t._id)} className="p-2 text-gray-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Schedule Tab */}
            {activeTab === 'schedule' && (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">Schedule Management</h3>
                <p className="text-gray-500">Schedule data is managed via the seed script. Contact your developer to update the schedule content.</p>
              </div>
            )}
          </>
        )}
      </main>

      {/* Registration Detail Modal */}
      {showDetailModal && selectedRegistration && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white">
              <h3 className="text-xl font-bold">Registration Details</h3>
              <button onClick={() => setShowDetailModal(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div><span className="text-sm text-gray-500">Name</span><p className="font-medium">{selectedRegistration.salutation} {selectedRegistration.user?.name}</p></div>
                <div><span className="text-sm text-gray-500">Email</span><p className="font-medium">{selectedRegistration.user?.email}</p></div>
                <div><span className="text-sm text-gray-500">Phone</span><p className="font-medium">{selectedRegistration.phone}</p></div>
                <div><span className="text-sm text-gray-500">Gender</span><p className="font-medium">{selectedRegistration.gender}</p></div>
                <div><span className="text-sm text-gray-500">Category</span><p className="font-medium">{selectedRegistration.category}</p></div>
                <div><span className="text-sm text-gray-500">Designation</span><p className="font-medium capitalize">{selectedRegistration.designation}</p></div>
                <div className="md:col-span-2"><span className="text-sm text-gray-500">Affiliation</span><p className="font-medium">{selectedRegistration.affiliation}, {selectedRegistration.affiliationCity}</p></div>
                <div><span className="text-sm text-gray-500">Fee</span><p className="font-medium">₹{selectedRegistration.registrationFeeAmount} ({selectedRegistration.registrationFeeType})</p></div>
                <div><span className="text-sm text-gray-500">Transaction ID</span><p className="font-medium">{selectedRegistration.transactionReferenceNumber}</p></div>
              </div>
              {selectedRegistration.status === 'pending' && (
                <div className="flex gap-4 pt-4 border-t">
                  <button onClick={() => { handleStatusUpdate(selectedRegistration._id, 'approved'); setShowDetailModal(false); }} className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-2"><Check className="w-5 h-5" /> Approve</button>
                  <button onClick={() => { handleStatusUpdate(selectedRegistration._id, 'rejected'); setShowDetailModal(false); }} className="flex-1 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center gap-2"><X className="w-5 h-5" /> Reject</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Announcement Modal */}
      {showAnnouncementModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full">
            <div className="p-6 border-b flex justify-between items-center">
              <h3 className="text-xl font-bold">{editingAnnouncement ? 'Edit' : 'Add'} Announcement</h3>
              <button onClick={() => setShowAnnouncementModal(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input type="text" value={announcementForm.title} onChange={(e) => setAnnouncementForm({ ...announcementForm, title: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                <textarea value={announcementForm.content} onChange={(e) => setAnnouncementForm({ ...announcementForm, content: e.target.value })} rows="3" className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                  <select value={announcementForm.priority} onChange={(e) => setAnnouncementForm({ ...announcementForm, priority: e.target.value })} className="w-full px-4 py-2 border rounded-lg">
                    <option value="normal">Normal</option>
                    <option value="important">Important</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
                <div className="flex items-center">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={announcementForm.isActive} onChange={(e) => setAnnouncementForm({ ...announcementForm, isActive: e.target.checked })} className="w-4 h-4" />
                    <span className="text-sm">Active</span>
                  </label>
                </div>
              </div>
              <button onClick={handleSaveAnnouncement} className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2">
                <Save className="w-5 h-5" /> Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Testimonial Modal */}
      {showTestimonialModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex justify-between items-center">
              <h3 className="text-xl font-bold">{editingTestimonial ? 'Edit' : 'Add'} Feedback</h3>
              <button onClick={() => setShowTestimonialModal(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input type="text" value={testimonialForm.name} onChange={(e) => setTestimonialForm({ ...testimonialForm, name: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role/Designation</label>
                  <input type="text" value={testimonialForm.role} onChange={(e) => setTestimonialForm({ ...testimonialForm, role: e.target.value })} className="w-full px-4 py-2 border rounded-lg" placeholder="e.g., PhD Student" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
                  <input type="number" value={testimonialForm.year} onChange={(e) => setTestimonialForm({ ...testimonialForm, year: parseInt(e.target.value) })} className="w-full px-4 py-2 border rounded-lg" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Institution</label>
                <input type="text" value={testimonialForm.institution} onChange={(e) => setTestimonialForm({ ...testimonialForm, institution: e.target.value })} className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Feedback</label>
                <textarea value={testimonialForm.feedback} onChange={(e) => setTestimonialForm({ ...testimonialForm, feedback: e.target.value })} rows="4" className="w-full px-4 py-2 border rounded-lg" placeholder="What did they say about the summer school?" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Rating (1-5)</label>
                  <input type="number" min="1" max="5" value={testimonialForm.rating} onChange={(e) => setTestimonialForm({ ...testimonialForm, rating: parseInt(e.target.value) })} className="w-full px-4 py-2 border rounded-lg" />
                </div>
                <div className="flex items-center">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={testimonialForm.isActive} onChange={(e) => setTestimonialForm({ ...testimonialForm, isActive: e.target.checked })} className="w-4 h-4" />
                    <span className="text-sm">Show on website</span>
                  </label>
                </div>
              </div>
              <button onClick={handleSaveTestimonial} className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2">
                <Save className="w-5 h-5" /> Save Feedback
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Speaker Modal */}
      {showSpeakerModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex justify-between items-center">
              <h3 className="text-xl font-bold">{editingSpeaker ? 'Edit' : 'Add'} Speaker</h3>
              <button onClick={() => setShowSpeakerModal(false)} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                <input type="text" value={speakerForm.name} onChange={(e) => setSpeakerForm({ ...speakerForm, name: e.target.value })} className="w-full px-4 py-2 border rounded-lg" placeholder="Dr. John Doe" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role *</label>
                  <input type="text" value={speakerForm.role} onChange={(e) => setSpeakerForm({ ...speakerForm, role: e.target.value })} className="w-full px-4 py-2 border rounded-lg" placeholder="Professor" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Order</label>
                  <input type="number" value={speakerForm.order} onChange={(e) => setSpeakerForm({ ...speakerForm, order: parseInt(e.target.value) || 0 })} className="w-full px-4 py-2 border rounded-lg" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Institution *</label>
                <input type="text" value={speakerForm.institution} onChange={(e) => setSpeakerForm({ ...speakerForm, institution: e.target.value })} className="w-full px-4 py-2 border rounded-lg" placeholder="IIT Delhi" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Topic *</label>
                <input type="text" value={speakerForm.topic} onChange={(e) => setSpeakerForm({ ...speakerForm, topic: e.target.value })} className="w-full px-4 py-2 border rounded-lg" placeholder="Deep Learning, Computer Vision" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                <textarea value={speakerForm.bio} onChange={(e) => setSpeakerForm({ ...speakerForm, bio: e.target.value })} rows="3" className="w-full px-4 py-2 border rounded-lg" placeholder="Brief bio..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                <input type="text" value={speakerForm.imageUrl} onChange={(e) => setSpeakerForm({ ...speakerForm, imageUrl: e.target.value })} className="w-full px-4 py-2 border rounded-lg" placeholder="/assets/speaker.jpg or https://..." />
              </div>
              <button onClick={handleSaveSpeaker} className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2">
                <Save className="w-5 h-5" /> {editingSpeaker ? 'Update' : 'Add'} Speaker
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { registrationService } from '../services/registrationService';
import { toast } from 'react-toastify';
import {
  User, FileText, CheckCircle, Clock, XCircle,
  LogOut, Home, AlertCircle, Loader, ChevronRight
} from 'lucide-react';

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [registration, setRegistration] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasRegistration, setHasRegistration] = useState(false);

  useEffect(() => {
    fetchRegistration();
  }, []);

  const fetchRegistration = async () => {
    try {
      const response = await registrationService.getMyRegistration();
      if (response.success) {
        setRegistration(response.data);
        setHasRegistration(true);
      }
    } catch (err) {
      if (err.response?.status !== 404) {
        console.error('Error fetching registration:', err);
      }
      setHasRegistration(false);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: {
        icon: <Clock className="w-5 h-5" />,
        text: 'Pending Review',
        color: 'bg-yellow-100 text-yellow-800 border-yellow-200'
      },
      approved: {
        icon: <CheckCircle className="w-5 h-5" />,
        text: 'Approved',
        color: 'bg-green-100 text-green-800 border-green-200'
      },
      rejected: {
        icon: <XCircle className="w-5 h-5" />,
        text: 'Rejected',
        color: 'bg-red-100 text-red-800 border-red-200'
      }
    };
    return badges[status] || badges.pending;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader className="w-12 h-12 animate-spin text-blue-600 mx-auto" />
          <p className="mt-4 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium">
                <Home className="w-5 h-5" />
                <span className="hidden sm:inline">Back to Home</span>
              </Link>
              <span className="text-gray-300">|</span>
              <span className="text-xl font-bold text-gray-900">Student Dashboard</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-gray-400" />
                <span className="text-gray-600 hidden sm:inline">{user?.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Welcome Card */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-8">
          <h1 className="text-2xl font-bold mb-2">
            Welcome to Deep Learning Summer School 2025
          </h1>
          <p className="text-blue-100">
            IIITDM Jabalpur • 4 Weeks of Intensive Learning
          </p>
        </div>

        {/* Registration Status */}
        {hasRegistration ? (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Your Registration</h2>
              {registration && (
                <div className={`flex items-center gap-2 px-4 py-2 rounded-full border ${getStatusBadge(registration.status).color}`}>
                  {getStatusBadge(registration.status).icon}
                  <span className="font-medium">{getStatusBadge(registration.status).text}</span>
                </div>
              )}
            </div>

            {registration && (
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-700">Personal Information</h3>
                  <div className="space-y-2 text-gray-600">
                    <p><span className="font-medium">Name:</span> {registration.salutation} {user?.name}</p>
                    <p><span className="font-medium">Phone:</span> {registration.phone}</p>
                    <p><span className="font-medium">Gender:</span> {registration.gender}</p>
                    <p><span className="font-medium">Category:</span> {registration.category}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-700">Affiliation</h3>
                  <div className="space-y-2 text-gray-600">
                    <p><span className="font-medium">Institute:</span> {registration.affiliation}</p>
                    <p><span className="font-medium">Designation:</span> {registration.designation}</p>
                    <p><span className="font-medium">City:</span> {registration.affiliationCity}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-700">Payment Details</h3>
                  <div className="space-y-2 text-gray-600">
                    <p><span className="font-medium">Fee Type:</span> {registration.registrationFeeType}</p>
                    <p><span className="font-medium">Amount:</span> ₹{registration.registrationFeeAmount}</p>
                    <p><span className="font-medium">Transaction ID:</span> {registration.transactionReferenceNumber}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-700">Areas of Interest</h3>
                  <div className="flex flex-wrap gap-2">
                    {registration.areasOfInterest?.map((area, idx) => (
                      <span key={idx} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {registration?.status === 'rejected' && registration?.adminNotes && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-red-800">Rejection Reason:</p>
                    <p className="text-red-700">{registration.adminNotes}</p>
                  </div>
                </div>
              </div>
            )}

            {registration?.status === 'approved' && (
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-green-800">Congratulations!</p>
                    <p className="text-green-700">Your registration has been approved. We'll send you further details via email.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">No Registration Found</h2>
            <p className="text-gray-600 mb-6">
              You haven't registered for the Summer School yet. Complete your registration to secure your spot.
            </p>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all"
            >
              Start Registration
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        )}
      </main>
    </div>
  );
};

export default StudentDashboard;

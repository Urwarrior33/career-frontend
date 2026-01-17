/**
 * Dashboard Page
 * 
 * Main dashboard that shows:
 * 1. User's career path and roadmap
 * 2. Progress update section (Month 1, 2, 3 completion status)
 * 3. Ability to update progress and get AI-adjusted roadmap
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUser, removeUser } from '../utils/storage';
import { apiCall } from '../config/api';

function Dashboard() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [isCompleted, setIsCompleted] = useState(true);

  useEffect(() => {
    const userEmail = getUser();
    if (!userEmail) {
      navigate('/login');
      return;
    }
    setEmail(userEmail);
    fetchProfile(userEmail);
  }, [navigate]);

  const fetchProfile = async (userEmail) => {
    try {
      setLoading(true);
      const data = await apiCall(`/api/profile/${userEmail}`);
      setProfile(data.profile);
    } catch (err) {
      setError(err.message || 'Failed to fetch profile');
    } finally {
      setLoading(false);
    }
  };

  const handleProgressUpdate = async () => {
    if (!selectedMonth) {
      setError('Please select a month');
      return;
    }

    try {
      setUpdating(true);
      setError('');
      setSuccess('');

      const data = await apiCall('/api/progress', {
        method: 'POST',
        body: JSON.stringify({
          email,
          month_completed: parseInt(selectedMonth),
          is_completed: isCompleted
        })
      });

      setSuccess(data.message || 'Progress updated successfully!');
      
      // Refresh profile to get updated roadmap
      await fetchProfile(email);
      
      // Clear form
      setSelectedMonth('');
      setIsCompleted(true);
    } catch (err) {
      setError(err.message || 'Failed to update progress');
    } finally {
      setUpdating(false);
    }
  };

  const handleLogout = () => {
    removeUser();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
        <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            Profile not found. Please create a profile first.
          </div>
          <button
            onClick={() => navigate('/profile')}
            className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700"
          >
            Create Profile
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-xl p-6 mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-gray-600">Welcome, {email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300"
          >
            Logout
          </button>
        </div>

        {/* Career Path */}
        {profile.career_path && (
          <div className="bg-white rounded-lg shadow-xl p-8 mb-6">
            <h2 className="text-2xl font-bold text-indigo-600 mb-4">
              Your Career Path
            </h2>
            <p className="text-2xl font-semibold text-gray-800">
              {profile.career_path}
            </p>
          </div>
        )}

        {/* Roadmap */}
        {profile.roadmap && (
          <div className="bg-white rounded-lg shadow-xl p-8 mb-6">
            <h2 className="text-2xl font-bold text-indigo-600 mb-4">
              Your Learning Roadmap
            </h2>
            <div className="bg-gray-50 rounded-lg p-6">
            <pre className="whitespace-pre-wrap text-gray-700 font-sans">
  {Array.isArray(profile.roadmap) 
    ? (profile.roadmap[0]?.roadmap || "Roadmap data is in a list format, check n8n keys.") 
    : profile.roadmap}
</pre>
            </div>
          </div>
        )}

        {/* Progress Update Section */}
        <div className="bg-white rounded-lg shadow-xl p-8 mb-6">
          <h2 className="text-2xl font-bold text-indigo-600 mb-4">
            Update Your Progress
          </h2>
          <p className="text-gray-600 mb-6">
            Tell us which month you've completed (or not completed), and we'll adjust your roadmap.
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Month
              </label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">Select a month</option>
                <option value="1">Month 1</option>
                <option value="2">Month 2</option>
                <option value="3">Month 3</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="status"
                    checked={isCompleted}
                    onChange={() => setIsCompleted(true)}
                    className="mr-2"
                  />
                  Completed
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="status"
                    checked={!isCompleted}
                    onChange={() => setIsCompleted(false)}
                    className="mr-2"
                  />
                  Not Completed
                </label>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
                {success}
              </div>
            )}

            <button
              onClick={handleProgressUpdate}
              disabled={updating || !selectedMonth}
              className="w-full bg-indigo-600 text-white py-3 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {updating ? 'Updating...' : 'Update Progress & Get Adjusted Roadmap'}
            </button>
          </div>
        </div>

        {/* Profile Info */}
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h2 className="text-2xl font-bold text-indigo-600 mb-4">
            Your Profile
          </h2>
          <div className="grid grid-cols-2 gap-4 text-gray-700">
            <div>
              <span className="font-semibold">Branch:</span> {profile.branch}
            </div>
            <div>
              <span className="font-semibold">Year:</span> {profile.year}
            </div>
            <div>
              <span className="font-semibold">Interest:</span> {profile.interest}
            </div>
            <div>
              <span className="font-semibold">Daily Time:</span> {profile.daily_time} mins
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

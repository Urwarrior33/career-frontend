/**
 * Profile Creation Page
 * 
 * Form to collect user profile information:
 * - Branch (CSE / IT / Other)
 * - Current Year (1-4)
 * - Interest (Web Dev / Data / AI / Govt)
 * - Daily Study Time (30-60 mins)
 * 
 * Submits data to backend API which saves it to Supabase.
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUser } from '../utils/storage';
import { apiCall } from '../config/api';

function Profile() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [formData, setFormData] = useState({
    branch: '',
    year: '',
    interest: '',
    daily_time: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check if user is logged in
    const userEmail = getUser();
    if (!userEmail) {
      navigate('/login');
      return;
    }
    setEmail(userEmail);
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Submit profile to backend
      await apiCall('/api/profile', {
        method: 'POST',
        body: JSON.stringify({
          email,
          ...formData,
          year: parseInt(formData.year),
          daily_time: parseInt(formData.daily_time)
        })
      });

      // Navigate to career page to get recommendation
      navigate('/career');
    } catch (err) {
      setError(err.message || 'Failed to save profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Create Your Profile
          </h1>
          <p className="text-gray-600 mb-8">
            Tell us about yourself so we can provide personalized career guidance.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Branch */}
            <div>
              <label htmlFor="branch" className="block text-sm font-medium text-gray-700 mb-2">
                Branch *
              </label>
              <select
                id="branch"
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              >
                <option value="">Select your branch</option>
                <option value="CSE">CSE (Computer Science Engineering)</option>
                <option value="IT">IT (Information Technology)</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Year */}
            <div>
              <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-2">
                Current Year *
              </label>
              <select
                id="year"
                name="year"
                value={formData.year}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              >
                <option value="">Select your year</option>
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
              </select>
            </div>

            {/* Interest */}
            <div>
              <label htmlFor="interest" className="block text-sm font-medium text-gray-700 mb-2">
                Career Interest *
              </label>
              <select
                id="interest"
                name="interest"
                value={formData.interest}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              >
                <option value="">Select your interest</option>
                <option value="Web Dev">Web Development</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Data">Data Science</option>
                <option value="AI">Artificial Intelligence</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="Cloud Computing">Cloud Computing</option>
                <option value="DevOps Engineering">DevOps Engineering</option>
                <option value="Mobile App Development">Mobile App Development</option>
                <option value="Govt">Government Jobs</option>
              </select>
            </div>

            {/* Daily Study Time */}
            <div>
              <label htmlFor="daily_time" className="block text-sm font-medium text-gray-700 mb-2">
                Daily Study Time (minutes) *
              </label>
              <input
                type="number"
                id="daily_time"
                name="daily_time"
                value={formData.daily_time}
                onChange={handleChange}
                min="30"
                max="60"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="30-60 minutes"
                required
              />
              <p className="text-sm text-gray-500 mt-1">
                How much time can you dedicate daily? (30-60 minutes)
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white py-3 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? 'Saving...' : 'Save Profile & Get Career Guidance'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;

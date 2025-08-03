import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ChangePassword = () => {
  // Mock state for form handling (replace with actual API logic)
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation (replace with actual API call)
    if (formData.newPassword !== formData.confirmNewPassword) {
      setError('New password and confirmation do not match.');
      setSuccess('');
      return;
    }
    if (formData.newPassword.length < 8) {
      setError('New password must be at least 8 characters long.');
      setSuccess('');
      return;
    }
    // Simulate successful password change
    setError('');
    setSuccess('Password changed successfully!');
    // In a real app, make an API call to update the password
    // e.g., axios.post('/api/change-password', formData)
  };

  return (
    <div className="bg-gradient-to-b from-gray-900 to-gray-700 min-h-screen flex items-center justify-center px-4 py-12">
      <div className="relative bg-gray-800 rounded-lg shadow-2xl p-8 sm:p-10 max-w-md w-full animate-fade-in">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 rounded-lg"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
          }}
        ></div>
        <div className="relative z-10">
          <h1 className="text-3xl sm:text-4xl font-bold text-white text-center mb-6">
            Change Your Password
          </h1>
          <p className="text-gray-300 text-center text-sm sm:text-base mb-8">
            Update your password to keep your PostPilot account secure.
          </p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="currentPassword" className="block text-sm sm:text-base font-medium text-gray-300">
                Current Password
              </label>
              <input
                type="password"
                id="currentPassword"
                name="currentPassword"
                value={formData.currentPassword}
                onChange={handleInputChange}
                placeholder="Enter your current password"
                className="mt-2 w-full bg-gray-900 border border-gray-600 rounded-lg py-2 px-4 text-white focus:outline-none focus:border-purple-500 transition-colors duration-300"
                required
              />
            </div>
            <div>
              <label htmlFor="newPassword" className="block text-sm sm:text-base font-medium text-gray-300">
                New Password
              </label>
              <input
                type="password"
                id="newPassword"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleInputChange}
                placeholder="Enter your new password"
                className="mt-2 w-full bg-gray-900 border border-gray-600 rounded-lg py-2 px-4 text-white focus:outline-none focus:border-purple-500 transition-colors duration-300"
                required
              />
            </div>
            <div>
              <label htmlFor="confirmNewPassword" className="block text-sm sm:text-base font-medium text-gray-300">
                Confirm New Password
              </label>
              <input
                type="password"
                id="confirmNewPassword"
                name="confirmNewPassword"
                value={formData.confirmNewPassword}
                onChange={handleInputChange}
                placeholder="Confirm your new password"
                className="mt-2 w-full bg-gray-900 border border-gray-600 rounded-lg py-2 px-4 text-white focus:outline-none focus:border-purple-500 transition-colors duration-300"
                required
              />
            </div>
            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}
            {success && (
              <p className="text-green-500 text-sm text-center">{success}</p>
            )}
            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-gray-900 font-semibold py-3 px-6 rounded-lg transition-colors duration-300 shadow-lg text-sm sm:text-base"
            >
              Change Password
            </button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-gray-300 text-sm sm:text-base">
              Return to{' '}
              <Link to="/dashboard" className="text-purple-400 hover:text-purple-300 font-semibold">
                Dashboard
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Inline Animation Styles */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ChangePassword;
import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  // Mock data for demonstration (replace with real API data)
  const posts = [
    { id: 1, platform: 'Twitter', content: 'New product launch coming soon! #PostPilot', status: 'Scheduled', date: '2025-08-04' },
    { id: 2, platform: 'Instagram', content: 'Check out our latest campaign! 📸', status: 'Published', date: '2025-08-02' },
  ];
  const analytics = {
    totalPosts: 120,
    engagementRate: '3.5%',
    impressions: '10.2K',
  };
  const users = [
    { id: 1, name: 'Sarah K.', role: 'Content Manager', email: 'sarah@postpilot.com' },
    { id: 2, name: 'James L.', role: 'Analyst', email: 'james@postpilot.com' },
  ];

  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row justify-between items-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-purple-400 animate-fade-in">
            PostPilot Admin Dashboard
          </h1>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <Link
              to="/create-post"
              className="bg-purple-600 hover:bg-purple-700 text-gray-900 font-semibold py-2 px-4 rounded-lg transition-colors duration-300 text-sm sm:text-base"
            >
              Create Post
            </Link>
            <Link
              to="/Login"
              className="bg-transparent border-2 border-purple-400 hover:bg-purple-400 hover:text-gray-900 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300 text-sm sm:text-base"
            >
              Logout
            </Link>
          </div>
        </header>

        {/* Overview Section */}
        <section className="bg-gray-800 rounded-lg shadow-lg p-6 mb-8 animate-fade-in">
          <h2 className="text-2xl font-semibold text-purple-300 mb-4">Overview</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-gray-700 p-4 rounded-lg text-center">
              <p className="text-gray-300 text-sm">Total Posts</p>
              <p className="text-xl font-bold text-white">{analytics.totalPosts}</p>
            </div>
            <div className="bg-gray-700 p-4 rounded-lg text-center">
              <p className="text-gray-300 text-sm">Engagement Rate</p>
              <p className="text-xl font-bold text-white">{analytics.engagementRate}</p>
            </div>
            <div className="bg-gray-700 p-4 rounded-lg text-center">
              <p className="text-gray-300 text-sm">Impressions</p>
              <p className="text-xl font-bold text-white">{analytics.impressions}</p>
            </div>
          </div>
        </section>

        {/* Scheduled Posts Section */}
        <section className="bg-gray-800 rounded-lg shadow-lg p-6 mb-8 animate-fade-in">
          <h2 className="text-2xl font-semibold text-purple-300 mb-4">Scheduled Posts</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-300">
                  <th className="p-3 text-sm">Platform</th>
                  <th className="p-3 text-sm">Content</th>
                  <th className="p-3 text-sm">Status</th>
                  <th className="p-3 text-sm">Date</th>
                  <th className="p-3 text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id} className="border-t border-gray-600 hover:bg-gray-700 transition-colors">
                    <td className="p-3 text-sm">{post.platform}</td>
                    <td className="p-3 text-sm truncate max-w-xs">{post.content}</td>
                    <td className="p-3 text-sm">{post.status}</td>
                    <td className="p-3 text-sm">{post.date}</td>
                    <td className="p-3 text-sm">
                      <button className="text-purple-400 hover:text-purple-300">Edit</button>
                      <button className="text-red-400 hover:text-red-300 ml-4">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* User Management Section */}
        <section className="bg-gray-800 rounded-lg shadow-lg p-6 animate-fade-in">
          <h2 className="text-2xl font-semibold text-purple-300 mb-4">User Management</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-300">
                  <th className="p-3 text-sm">Name</th>
                  <th className="p-3 text-sm">Role</th>
                  <th className="p-3 text-sm">Email</th>
                  <th className="p-3 text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-t border-gray-600 hover:bg-gray-700 transition-colors">
                    <td className="p-3 text-sm">{user.name}</td>
                    <td className="p-3 text-sm">{user.role}</td>
                    <td className="p-3 text-sm">{user.email}</td>
                    <td className="p-3 text-sm">
                      <button className="text-purple-400 hover:text-purple-300">Edit</button>
                      <button className="text-red-400 hover:text-red-300 ml-4">Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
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

export default AdminDashboard;
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ConnectSocialMedia = () => {
  // Mock state for connected accounts (replace with real API data)
  const [connectedAccounts, setConnectedAccounts] = useState([
    { platform: 'Twitter', connected: false, id: null },
    { platform: 'Instagram', connected: false, id: null },
    { platform: 'Facebook', connected: false, id: null },
    { platform: 'LinkedIn', connected: false, id: null },
  ]);

  // Mock function to simulate connecting an account (replace with real OAuth logic)
  const handleConnect = (platform) => {
    // Simulate OAuth redirect
    alert(`Redirecting to ${platform} for authentication...`);
    // In a real app, redirect to the platform's OAuth URL, e.g.:
    // window.location.href = `https://api.twitter.com/oauth/authorize?...`;
    // Update state after successful OAuth callback
    setConnectedAccounts((prev) =>
      prev.map((account) =>
        account.platform === platform
          ? { ...account, connected: true, id: `mock_${platform}_123` }
          : account
      )
    );
  };

  return (
    <div className="bg-gradient-to-b from-gray-900 to-gray-700 min-h-screen flex items-center justify-center px-4 py-12">
      <div className="container mx-auto">
        <div className="relative bg-gray-800 rounded-lg shadow-2xl p-8 sm:p-10 max-w-3xl w-full animate-fade-in">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20 rounded-lg"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
            }}
          ></div>
          <div className="relative z-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-white text-center mb-6">
              Connect Your Social Media Accounts
            </h1>
            <p className="text-gray-300 text-center text-sm sm:text-base mb-8">
              Link your social media profiles to PostPilot to start scheduling, managing, and analyzing your posts across multiple platforms.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {connectedAccounts.map((account) => (
                <div
                  key={account.platform}
                  className="bg-gray-700 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 flex items-center justify-between"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center">
                      <span className="text-white font-bold text-lg">
                        {account.platform.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{account.platform}</h3>
                      <p className="text-gray-300 text-sm">
                        {account.connected ? `Connected (ID: ${account.id})` : 'Not Connected'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleConnect(account.platform)}
                    disabled={account.connected}
                    className={`py-2 px-4 rounded-lg font-semibold text-sm sm:text-base transition-colors duration-300 ${
                      account.connected
                        ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                        : 'bg-purple-600 hover:bg-purple-700 text-gray-900 shadow-lg'
                    }`}
                  >
                    {account.connected ? 'Connected' : `Connect ${account.platform}`}
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <p className="text-gray-300 text-sm sm:text-base">
                Finished connecting?{' '}
                <Link
                  to="/dashboard"
                  className="text-purple-400 hover:text-purple-300 font-semibold"
                >
                  Back to Dashboard
                </Link>
              </p>
            </div>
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

export default ConnectSocialMedia;
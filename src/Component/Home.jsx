import React from 'react';
import { Link } from 'react-router-dom';

const WelcomePage = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <div className="container mx-auto px-4 py-12">
        {/* Enhanced Hero Section */}
        <section className="relative bg-gradient-to-r from-purple-600 to-gray-800 text-center py-20 md:py-32 rounded-lg shadow-2xl overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1516321310762-7d873e4b60c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
            }}
          ></div>
          <div className="relative z-10">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 animate-fade-in-down">
              Skyrockets Your Content with PostPilot
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-200 mb-8 max-w-3xl mx-auto animate-fade-in-up">
              Effortlessly schedule, manage, and analyze your social media content in one powerful, intuitive platform designed for creators and teams.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                to="/dashboard"
                className="bg-purple-600 hover:bg-purple-700 text-gray-900 font-semibold py-3 px-8 rounded-lg transition-colors duration-300 text-sm sm:text-base md:text-lg shadow-lg"
              >
                Get Started
              </Link>
              <Link
                to="/SignUp"
                className="bg-transparent border-2 border-purple-400 hover:bg-purple-400 hover:text-gray-900 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300 text-sm sm:text-base md:text-lg"
              >
                Sign Up
              </Link>
              <Link
                to="/Login"
                className="bg-transparent border-2 border-purple-400 hover:bg-purple-400 hover:text-gray-900 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300 text-sm sm:text-base md:text-lg"
              >
                Login
              </Link>
              <button
                onClick={() => {
                  window.location.href = '/auth/google';
                }}
                className="bg-white text-gray-900 font-semibold py-3 px-8 rounded-lg flex items-center justify-center space-x-2 hover:bg-gray-200 transition-colors duration-300 text-sm sm:text-base md:text-lg shadow-lg"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.24 10.4v3.3h4.8c-.2 1.7-1.6 3.2-3.4 3.8-1.1.4-2.3.6-3.6.6-2.7 0-5-1.8-5.8-4.3-.3-.9-.4-1.8-.4-2.7s.1-1.8.4-2.7c.8-2.5 3.1-4.3 5.8-4.3 1.3 0 2.5.5 3.5 1.3l2.6-2.6C15.4 2.2 13.5 1 11.4 1 6.6 1 2.7 4.9 2.7 9.7s3.9 8.7 8.7 8.7c2.5 0 4.7-1 6.3-2.7 1.6-1.7 2.5-4 2.5-6.5 0-.7-.1-1.4-.2-2.2h-7.8z"
                  />
                </svg>
                <span>Login with Google</span>
              </button>
            </div>
          </div>
        </section>

        {/* Enhanced Features Section */}
        <section className="py-20 md:py-28">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-purple-400 animate-fade-in">
            Why Choose PostPilot?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-2xl font-semibold mb-4 text-purple-300">Effortless Scheduling</h3>
              <p className="text-gray-300">
                Plan and schedule your social media posts across multiple platforms with a simple, drag-and-drop interface.
              </p>
            </div>
            <div className="bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-2xl font-semibold mb-4 text-purple-300">Real-Time Analytics</h3>
              <p className="text-gray-300">
                Gain deep insights into engagement and performance with real-time, customizable analytics dashboards.
              </p>
            </div>
            <div className="bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-2xl font-semibold mb-4 text-purple-300">Collaborative Workflows</h3>
              <p className="text-gray-300">
                Streamline team collaboration with shared calendars, approval workflows, and role-based access.
              </p>
            </div>
            <div className="bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-2xl font-semibold mb-4 text-purple-300">AI-Powered Insights</h3>
              <p className="text-gray-300">
                Leverage AI to optimize posting times, suggest content ideas, and boost audience engagement.
              </p>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-gray-800 rounded-lg">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-purple-400">
            What Our Users Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-700 p-6 rounded-lg shadow-md">
              <p className="text-gray-200 italic mb-4">
                "PostPilot transformed how we manage our social media. Scheduling is a breeze, and the analytics are a game-changer!"
              </p>
              <p className="text-purple-300 font-semibold">— Sarah K., Marketing Manager</p>
            </div>
            <div className="bg-gray-700 p-6 rounded-lg shadow-md">
              <p className="text-gray-200 italic mb-4">
                "The AI insights helped us double our engagement rates in just weeks. Highly recommend PostPilot!"
              </p>
              <p className="text-purple-300 font-semibold">— James L., Content Creator</p>
            </div>
            <div className="bg-gray-700 p-6 rounded-lg shadow-md">
              <p className="text-gray-200 italic mb-4">
                "Our team loves the collaborative features. It’s never been easier to align on content strategy."
              </p>
              <p className="text-purple-300 font-semibold">— Emily R., Social Media Lead</p>
            </div>
          </div>
        </section>

        {/* Call-to-Action Banner */}
        <section className="py-16 text-center bg-gradient-to-r from-purple-700 to-gray-900 rounded-lg shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Ready to Elevate Your Content Strategy?
          </h2>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-xl mx-auto">
            Join thousands of creators and businesses using PostPilot to streamline their social media workflows.
          </p>
          <Link
            to="/SignUp"
            className="bg-purple-600 hover:bg-purple-700 text-gray-900 font-semibold py-3 px-8 rounded-lg transition-colors duration-300 text-base md:text-lg shadow-lg"
          >
            Join Now
          </Link>
        </section>
      </div>

      {/* Inline Tailwind Animation Styles */}
      <style>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-down {
          animation: fadeInDown 1s ease-out;
        }

        .animate-fade-in-up {
          animation: fadeInUp 1s ease-out;
        }
      `}</style>
    </div>
  );
};

export default WelcomePage;
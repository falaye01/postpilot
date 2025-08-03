import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Copyright Section */}
          <div className="mb-4 md:mb-0">
            <p className="text-sm">&copy; {new Date().getFullYear()} PostPilot. All rights reserved.</p>
          </div>

          {/* Navigation Links */}
          <div className="flex space-x-6 mb-4 md:mb-0">
            <a href="/about" className="text-sm hover:text-blue-400 transition-colors">About</a>
            <a href="/privacy" className="text-sm hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="/terms" className="text-sm hover:text-blue-400 transition-colors">Terms of Service</a>
            <a href="/contact" className="text-sm hover:text-blue-400 transition-colors">Contact</a>
          </div>

          {/* Social Media Icons */}
          <div className="flex space-x-4">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
              </svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5.06 3.66 9.25 8.44 10.02v-7.08h-2.54v-2.94h2.54v-2.24c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.91h2.78l-.45 2.94h-2.33v7.08c4.78-.77 8.44-4.96 8.44-10.02 0-5.53-4.5-10.02-10-10.02z" />
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M4.98 3.5c0 1.38-1.12 2.5-2.5 2.5S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.98 0h-4.96v16h4.96v-8.62c0-2.22 1.18-4.34 3.64-4.34 2.46 0 3.64 2.12 3.64 4.34v8.62h4.96v-9.4c0-5.06-2.72-7.4-6.34-7.4-2.94 0-4.26 1.64-4.98 2.78v-2.38z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
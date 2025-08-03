
const FailedResponse = ({ message = 'There was an error processing your request. Please try again.' }) => {
  return (
    <div className="bg-gradient-to-b from-gray-900 to-gray-700 min-h-screen flex items-center justify-center px-4 py-12">
      <div className="relative bg-gray-800 rounded-lg shadow-2xl p-8 sm:p-10 max-w-md w-full animate-fade-in">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 rounded-lg"
        ></div>
        <div className="relative z-10 text-center">
          <div className="flex justify-center mb-6">
            <svg
              className="w-12 h-12 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Oops, Something Went Wrong
          </h1>
          <p className="text-gray-300 text-sm sm:text-base mb-6">
            {message}
          </p>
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

export default FailedResponse;
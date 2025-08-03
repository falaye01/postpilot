import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const VerifyForgotPassword = () => {
  return (
    <StyledWrapper>
      <div className="container mx-auto px-4 py-12 flex justify-center items-center min-h-screen">
        <div className="relative bg-gray-800 rounded-lg shadow-2xl p-8 sm:p-10 max-w-md w-full animate-fade-in">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20 rounded-lg"
            // style={{
            //   backgroundImage:
            //     "url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
            // }}
          ></div>
          <div className="relative z-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-white text-center mb-6">
               Reset Password
            </h1>
            <p className="text-gray-300 text-center text-sm sm:text-base mb-8">
              Enter the verification code sent to your email and your new password.
            </p>
            <form className="space-y-6">
              <div>
                <label htmlFor="code" className="block text-sm sm:text-base font-medium text-gray-300">
                  Verification Code
                </label>
                <input
                  type="number"
                  required
                  id="code"
                  name="code"
                  placeholder="Enter your verification code"
                  className="mt-2 w-full bg-gray-900 border border-gray-600 rounded-lg py-2 px-4 text-white focus:outline-none focus:border-purple-500 transition-colors duration-300"
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm sm:text-base font-medium text-gray-300">
                  New Password
                </label>
                <input
                  type="password"
                  required
                  id="password"
                  name="password"
                  placeholder="Enter your new password"
                  className="mt-2 w-full bg-gray-900 border border-gray-600 rounded-lg py-2 px-4 text-white focus:outline-none focus:border-purple-500 transition-colors duration-300"
                />
              </div>
              <div>
                <label htmlFor="confirm-password" className="block text-sm sm:text-base font-medium text-gray-300">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  required
                  id="confirm-password"
                  name="confirm-password"
                  placeholder="Confirm your new password"
                  className="mt-2 w-full bg-gray-900 border border-gray-600 rounded-lg py-2 px-4 text-white focus:outline-none focus:border-purple-500 transition-colors duration-300"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-700 text-gray-900 font-semibold py-3 px-6 rounded-lg transition-colors duration-300 shadow-lg text-sm sm:text-base"
              >
                Reset Password
              </button>
            </form>
            <div className="mt-6 text-center space-y-4">
              <p className="text-gray-300 text-sm sm:text-base">
                Didn't receive the code?{' '}
                <a href="/forgot-password" className="text-purple-400 hover:text-purple-300 font-semibold">
                  Resend Code
                </a>
              </p>
              <p className="text-gray-300 text-sm sm:text-base">
                Back to{' '}
                <Link to="/Login" className="text-purple-400 hover:text-purple-300 font-semibold">
                  Login
                </Link>
              </p>
              <p className="text-gray-300 text-sm sm:text-base">
                Don't have an account?{' '}
                <Link to="/SignUp" className="text-purple-400 hover:text-purple-300 font-semibold">
                  Sign Up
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
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  background: linear-gradient(to bottom, rgba(17, 24, 39, 1), rgba(44, 62, 80, 1));
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;

  .container {
    max-width: 1200px;
  }

  @media (max-width: 640px) {
    .container {
      padding-left: 1rem;
      padding-right: 1rem;
    }

    .max-w-md {
      max-width: 90vw;
    }

    h1 {
      font-size: clamp(1.75rem, 6vw, 2.5rem);
    }

    p {
      font-size: clamp(0.875rem, 3.5vw, 1rem);
    }

    button {
      padding: clamp(0.5rem, 2vw, 0.75rem) clamp(1rem, 4vw, 1.5rem);
    }
  }

  @media (min-width: 641px) and (max-width: 1024px) {
    .container {
      padding-left: 1.5rem;
      padding-right: 1.5rem;
    }

    .max-w-md {
      max-width: 80vw;
    }
  }
`;

export default VerifyForgotPassword;
// pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-green-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-deep-green-500 dark:text-deep-green-400 mb-4">
            🌙 Digital Barkah
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            A clean, respectful community where Muslims can share reminders, 
            Quran verses, duas, Islamic content, and connect through goodness
          </p>
          <p className="text-lg text-gray-600 mt-2 italic">
            No negativity, no haram content, just "digital barakah"
          </p>
        </header>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              🚀 Phase 2 - Authentication Complete!
            </h2>
            <div className="space-y-3 text-gray-700 mb-6">
              <p className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                User registration with JWT authentication
              </p>
              <p className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Login and logout functionality
              </p>
              <p className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                Protected routes and authentication context
              </p>
              <p className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                User profile with madhhab and interests selection
              </p>
            </div>

            {!isAuthenticated ? (
              <div className="flex space-x-4 justify-center">
                <Link to="/register" className="btn-primary">
                  Sign Up
                </Link>
                <Link to="/login" className="btn-secondary">
                  Sign In
                </Link>
              </div>
            ) : (
              <div className="flex space-x-4 justify-center">
                <Link to="/feed" className="btn-primary">
                  Go to Feed
                </Link>
                <Link to="/dashboard" className="btn-secondary">
                  Dashboard
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;


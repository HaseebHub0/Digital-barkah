// pages/Dashboard.js
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-green-50">
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-deep-green-500 dark:text-deep-green-400">
              🌙 Digital Barkah
            </h1>
            <div className="flex items-center space-x-4">
              <Link to="/feed" className="text-gray-700 hover:text-deep-green-500 dark:text-deep-green-400">
                Feed
              </Link>
              <span className="text-gray-700">Welcome, {user?.name}</span>
              <button
                onClick={handleLogout}
                className="btn-secondary text-sm"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              🎉 Welcome to Digital Barkah!
            </h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-2">Your Profile</h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                  <p><span className="font-medium">Name:</span> {user?.name}</p>
                  <p><span className="font-medium">Email:</span> {user?.email}</p>
                  {user?.madhhab && (
                    <p><span className="font-medium">Madhhab:</span> {user.madhhab}</p>
                  )}
                  {user?.interests && user.interests.length > 0 && (
                    <p>
                      <span className="font-medium">Interests:</span>{' '}
                      {user.interests.join(', ')}
                    </p>
                  )}
                  {user?.location && (
                    <p><span className="font-medium">Location:</span> {user.location}</p>
                  )}
                  {user?.bio && (
                    <p><span className="font-medium">Bio:</span> {user.bio}</p>
                  )}
                  {user?.favAyah && (
                    <div>
                      <p className="font-medium mb-1">Favorite Ayah:</p>
                      <p className="text-gray-700 italic">{user.favAyah}</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <Link to="/feed" className="btn-primary inline-block">
                  Go to Feed →
                </Link>
              </div>

              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-2">
                  ✅ Phase 3 - Post System Complete!
                </h3>
                <div className="space-y-2 text-gray-700">
                  <p className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Create posts with text and images
                  </p>
                  <p className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Category filtering (Verse, Dua, Reflection, Motivation)
                  </p>
                  <p className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Like and comment on posts
                  </p>
                  <p className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Cloudinary image upload integration
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

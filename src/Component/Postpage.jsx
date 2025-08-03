import React, { useState } from 'react';
const platforms = ['Twitter/X', 'Instagram', 'LinkedIn', 'TikTok', "Facebook"];

const Postpage = () => {
  const [postContent, setPostContent] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState(platforms[0]);
  const [scheduleTime, setScheduleTime] = useState('');

  const handlePostSubmit = (e) => {
    e.preventDefault();
    // Simulate API call to Node.js backend
    console.log('Posting to:', selectedPlatform, 'Content:', postContent, 'Scheduled for:', scheduleTime);
    // Reset form
    setPostContent('');
    setScheduleTime('');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Post Content</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Post Creation Form */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Create a Post</h2>
          <form onSubmit={handlePostSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Platform</label>
              <select
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                value={selectedPlatform}
                onChange={(e) => setSelectedPlatform(e.target.value)}
              >
                {platforms.map((platform) => (
                  <option key={platform} value={platform}>{platform}</option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Post Content</label>
              <textarea
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
                rows="4"
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                placeholder="Write your post here..."
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Schedule Post</label>
              <input
                type="datetime-local"
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                value={scheduleTime}
                onChange={(e) => setScheduleTime(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
            >
              Schedule Post
            </button>
          </form>
        </div>
        {/* Post Preview */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Instagram Preview</h2>
          <p className="text-gray-700">Platform: {selectedPlatform}</p>
          <p className="text-gray-700">Content: {postContent || 'No content yet'}</p>
          <p className="text-gray-700">Scheduled: {scheduleTime || 'Not scheduled'}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">LinkedIn Preview</h2>
          <p className="text-gray-700">Platform: {selectedPlatform}</p>
          <p className="text-gray-700">Content: {postContent || 'No content yet'}</p>
          <p className="text-gray-700">Scheduled: {scheduleTime || 'Not scheduled'}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Facebook Preview</h2>
          <p className="text-gray-700">Platform: {selectedPlatform}</p>
          <p className="text-gray-700">Content: {postContent || 'No content yet'}</p>
          <p className="text-gray-700">Scheduled: {scheduleTime || 'Not scheduled'}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Twitter Preview</h2>
          <p className="text-gray-700">Platform: {selectedPlatform}</p>
          <p className="text-gray-700">Content: {postContent || 'No content yet'}</p>
          <p className="text-gray-700">Scheduled: {scheduleTime || 'Not scheduled'}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Whatsapp Preview</h2>
          <p className="text-gray-700">Platform: {selectedPlatform}</p>
          <p className="text-gray-700">Content: {postContent || 'No content yet'}</p>
          <p className="text-gray-700">Scheduled: {scheduleTime || 'Not scheduled'}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Tiktok Preview</h2>
          <p className="text-gray-700">Platform: {selectedPlatform}</p>
          <p className="text-gray-700">Content: {postContent || 'No content yet'}</p>
          <p className="text-gray-700">Scheduled: {scheduleTime || 'Not scheduled'}</p>
        </div>
      </div>
    </div>
  );
};

export default Postpage;
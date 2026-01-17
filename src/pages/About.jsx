import React from 'react';

const About = () => {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-black text-white flex items-center justify-center py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
            About LinkSprint
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Revolutionizing the way you share and manage URLs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="bg-gray-900/80 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-gray-700">
            <h2 className="text-2xl font-bold mb-4 text-cyan-400">Our Mission</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              LinkSprint was created to simplify the way people share long, unwieldy URLs. 
              We believe that sharing information should be effortless and elegant.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Our platform transforms complex URLs into clean, memorable links that are easy to share across any medium.
            </p>
          </div>

          <div className="bg-gray-900/80 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-gray-700">
            <h2 className="text-2xl font-bold mb-4 text-purple-400">Why Choose Us?</h2>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                <span>Lightning fast URL shortening</span>
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                <span>Secure and reliable service</span>
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                <span>Clean, modern interface</span>
              </li>
              <li className="flex items-start">
                <span className="text-cyan-400 mr-2">✓</span>
                <span>No registration required</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 bg-gray-900/80 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-gray-700">
          <h2 className="text-2xl font-bold mb-6 text-center text-pink-400">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gray-800/50 rounded-xl">
              <div className="text-4xl mb-4">🔗</div>
              <h3 className="text-xl font-bold mb-2">Paste URL</h3>
              <p className="text-gray-400">Enter your long URL into our simple interface</p>
            </div>
            <div className="text-center p-6 bg-gray-800/50 rounded-xl">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-2">Shorten</h3>
              <p className="text-gray-400">Click to generate your shortened link instantly</p>
            </div>
            <div className="text-center p-6 bg-gray-800/50 rounded-xl">
              <div className="text-4xl mb-4">📤</div>
              <h3 className="text-xl font-bold mb-2">Share</h3>
              <p className="text-gray-400">Copy and share your new link anywhere</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
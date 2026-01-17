import React from 'react';

const Creator = () => {
  // Creator info
  const creator = () => ({
    name: 'Abhaya Bikram Shahi',
    age: 15,
    city: 'Kathmandu',
    specialties: ['React', 'Node.js', 'Java', 'Abhaya Language'],
    philosophy: '"Simplicity is the soul of efficiency"',
    experience: '8+ years in web development',
    initials: 'AB' // For avatar
  });

  const info = creator();

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-black text-white flex items-center justify-center py-12">
      <div className="container mx-auto px-4 max-w-4xl">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
            Meet the Creator
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            The mind behind LinkSprint
          </p>
        </div>

        {/* Creator Card */}
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/3 flex justify-center">
            <div className="w-48 h-48 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-6xl font-bold text-white">
              {info.initials}
            </div>
          </div>
          
          <div className="md:w-2/3">
            <div className="bg-gray-900/80 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-gray-700">
              <h2 className="text-2xl font-bold mb-4 text-cyan-400">{info.name}</h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                Passionate full-stack developer with expertise in creating intuitive and efficient web applications. 
                {info.name} believes in simplifying complex tasks through elegant solutions.
              </p>
              
              <div className="space-y-3">
                <div className="flex items-center text-gray-300">
                  <span className="w-32 text-cyan-400 font-medium">Age:</span>
                  <span>{info.age}</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <span className="w-32 text-cyan-400 font-medium">City:</span>
                  <span>{info.city}</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <span className="w-32 text-cyan-400 font-medium">Specialties:</span>
                  <span>{info.specialties.join(', ')}</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <span className="w-32 text-cyan-400 font-medium">Experience:</span>
                  <span>{info.experience}</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <span className="w-32 text-cyan-400 font-medium">Philosophy:</span>
                  <span>{info.philosophy}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { emoji: '🚀', title: 'Innovation', desc: 'Constantly exploring new technologies and methodologies to improve user experience', color: 'text-cyan-400' },
            { emoji: '💡', title: 'Vision', desc: 'Building tools that make digital life easier and more efficient for everyone', color: 'text-purple-400' },
            { emoji: '🔧', title: 'Craftsmanship', desc: 'Paying attention to every detail to create products that are both beautiful and functional', color: 'text-pink-400' }
          ].map((feature, idx) => (
            <div key={idx} className="bg-gray-900/80 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-gray-700 text-center">
              <div className="text-3xl mb-4">{feature.emoji}</div>
              <h3 className={`text-xl font-bold mb-2 ${feature.color}`}>{feature.title}</h3>
              <p className="text-gray-300 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Connect Section */}
        <div className="mt-12 bg-gray-900/80 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-gray-700">
          <h2 className="text-2xl font-bold mb-4 text-center text-cyan-400">Connect</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="px-6 py-3 bg-gray-800 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors cursor-pointer">
              📧 Email: abhayabikramshahiofficial@gmail.com
            </div>
            <div className="px-6 py-3 bg-gray-800 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors cursor-pointer">
              💼 LinkedIn: /in/abhaya-bikramn-shahi
            </div>
            <div className="px-6 py-3 bg-gray-800 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors cursor-pointer">
              🐙 GitHub: @abhayaos
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Creator;

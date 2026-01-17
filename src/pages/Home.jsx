import React, { useState } from 'react';

function Home() {
  const [url, setUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState([]);

  const handleShorten = async () => {
    if (!url) return;
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/shorten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ longurl: url }),
      });
      const data = await res.json();
      setShortUrl(data.shortUrl);
      setHistory(prev => [{ original: url, short: data.shortUrl, timestamp: new Date().toLocaleString() }, ...prev.slice(0, 4)]); // Keep only last 5 entries
      setCopied(false);
      setUrl('');
    } catch (error) {
      console.error('Error shortening URL:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (link) => {
    navigator.clipboard.writeText(link);
    setCopied(link);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
            LinkSprint
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Transform long URLs into sleek, shareable links in seconds. Your gateway to streamlined sharing.
          </p>
        </header>

        {/* URL Shortener Card */}
        <div className="bg-gray-900/80 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-gray-700 mb-12">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <input
              type="text"
              placeholder="Paste your long URL here..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="flex-1 px-6 py-4 rounded-xl bg-gray-800 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              onKeyPress={(e) => e.key === 'Enter' && handleShorten()}
            />
            <button
              onClick={handleShorten}
              disabled={loading}
              className="px-8 py-4 bg-black hover:from-cyan-600 hover:to-blue-700 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
              ) : 'Sprint Link'}
            </button>
          </div>

          {/* Result Display */}
          {shortUrl && (
            <div className="mt-6 animate-fade-in-up">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-1 rounded-xl">
                <div className="bg-gray-900 rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-emerald-300 break-all text-lg flex-1">{shortUrl}</p>
                  <button
                    onClick={() => handleCopy(shortUrl)}
                    className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 rounded-lg font-medium transition-all duration-300 whitespace-nowrap"
                  >
                    {copied === shortUrl ? 'Copied! ✓' : 'Copy Link'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Recent History */}
        {history.length > 0 && (
          <div className="bg-gray-900/80 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-gray-700">
            <h2 className="text-2xl font-bold mb-4 text-center">Recent Links</h2>
            <div className="space-y-3">
              {history.map((item, index) => (
                <div 
                  key={index}
                  className="bg-gray-800/50 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 hover:bg-gray-700/50 transition-colors duration-200"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-300 truncate text-sm">{item.original}</p>
                    <p className="text-cyan-400 font-mono text-sm mt-1 truncate">{item.short}</p>
                    <p className="text-gray-500 text-xs mt-1">{item.timestamp}</p>
                  </div>
                  <button
                    onClick={() => handleCopy(item.short)}
                    className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg text-sm transition-colors duration-200 whitespace-nowrap"
                  >
                    Copy
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-gray-900/80 backdrop-blur-lg rounded-xl p-6 text-center border border-gray-700 hover:border-cyan-400/50 transition-colors duration-300">
            <div className="text-3xl mb-3">⚡</div>
            <h3 className="text-xl font-bold mb-2">Lightning Fast</h3>
            <p className="text-gray-300">Generate short links in milliseconds with our optimized service</p>
          </div>
          <div className="bg-gray-900/80 backdrop-blur-lg rounded-xl p-6 text-center border border-gray-700 hover:border-purple-400/50 transition-colors duration-300">
            <div className="text-3xl mb-3">🔒</div>
            <h3 className="text-xl font-bold mb-2">Secure & Reliable</h3>
            <p className="text-gray-300">Enterprise-grade security to protect your links and data</p>
          </div>
          <div className="bg-gray-900/80 backdrop-blur-lg rounded-xl p-6 text-center border border-gray-700 hover:border-pink-400/50 transition-colors duration-300">
            <div className="text-3xl mb-3">📊</div>
            <h3 className="text-xl font-bold mb-2">Track Analytics</h3>
            <p className="text-gray-300">Monitor clicks and engagement with detailed analytics</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;

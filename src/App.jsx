import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MusicProvider } from './context/MusicContext';
import Player from './components/Player';
import MainPage from './components/MainPage';
import FavoritesPage from './components/FavoritesPage';
import RecentlyPlayedPage from './components/RecentlyPlayedPage';

function AppContent() {
  const [activeTab, setActiveTab] = useState('main');
  const [menuOpen, setMenuOpen] = useState(false);

  const renderPage = () => {
    switch (activeTab) {
      case 'favorites':
        return <FavoritesPage />;
      case 'recent':
        return <RecentlyPlayedPage />;
      default:
        return <MainPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-600 via-purple-600 to-blue-600">
      <div className="min-h-screen bg-black/30 backdrop-blur-sm">
        <div className="flex h-screen overflow-hidden">
          {/* Sidebar */}
          <div
            className={`fixed md:relative w-64 h-full bg-black/40 backdrop-blur-xl border-r border-white/10 z-50 transform transition-transform duration-300 ${
              menuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
            }`}
          >
            <div className="p-6">
              {/* Logo */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-full" />
                  <span className="text-white font-bold text-xl">Music</span>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                <button
                  onClick={() => {
                    setActiveTab('main');
                    setMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'main'
                      ? 'bg-white/20 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  For You
                </button>
                <button
                  onClick={() => {
                    setActiveTab('favorites');
                    setMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'favorites'
                      ? 'bg-white/20 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  Favourites
                </button>
                <button
                  onClick={() => {
                    setActiveTab('recent');
                    setMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'recent'
                      ? 'bg-white/20 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  Recently Played
                </button>
              </nav>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden fixed top-4 left-4 z-40 p-2 bg-black/60 backdrop-blur-xl rounded-lg border border-white/10 shadow-lg"
          >
            <Menu className="w-5 h-5 text-white" />
          </button>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden ml-0 md:ml-0">
            {/* Song List (Desktop) */}
            <div className="hidden md:block w-full md:w-2/5 border-r border-white/10 overflow-hidden">
              {renderPage()}
            </div>

            {/* Player - Fixed for mobile */}
            <div className="flex-1 overflow-auto pb-[40vh] md:pb-0 pt-16 md:pt-0">
              <Player />
            </div>
          </div>

          {/* Mobile Song List (Bottom Sheet) */}
          <div className="md:hidden fixed bottom-0 inset-x-0 h-[35vh] bg-black/40 backdrop-blur-xl border-t border-white/10 rounded-t-3xl overflow-hidden">
            {renderPage()}
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <MusicProvider>
      <AppContent />
    </MusicProvider>
  );
}

export default App;
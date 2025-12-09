import React from 'react';
import { Heart } from 'lucide-react';
import { useMusic } from '../context/MusicContext';

const RecentlyPlayedPage = () => {
  const { recentlyPlayed, currentTrack, playTrack, isFavorite, toggleFavorite } = useMusic();

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-blue-900/50 to-gray-900/50">
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <h2 className="text-2xl font-bold text-white">Recently Played</h2>
      </div>

      {/* Song List */}
      <div className="flex-1 overflow-y-auto p-4">
        {recentlyPlayed.length === 0 ? (
          // Empty State
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="text-6xl mb-4">🎵</div>
            <p className="text-gray-400 text-lg">No recently played songs</p>
            <p className="text-gray-500 text-sm mt-2">
              Your listening history will appear here
            </p>
          </div>
        ) : (
          // Songs List
          recentlyPlayed.map(song => (
            <div
              key={song.id}
              onClick={() => playTrack(song)}
              className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all mb-2 ${
                currentTrack.id === song.id
                  ? 'bg-white/20'
                  : 'hover:bg-white/10'
              }`}
            >
              <img
                src={song.thumbnail}
                alt={song.title}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-medium truncate">{song.title}</h3>
                <p className="text-gray-400 text-sm truncate">{song.artist}</p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(song);
                }}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <Heart
                  className={`w-5 h-5 ${
                    isFavorite(song.id)
                      ? 'fill-red-500 text-red-500'
                      : 'text-gray-400'
                  }`}
                />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecentlyPlayedPage;
import React, { useState } from 'react';
import { Search, Heart } from 'lucide-react';
import { useMusic } from '../context/MusicContext';
import { SONGS } from '../data/songs';

const MainPage = () => {
  const { currentTrack, playTrack, isFavorite, toggleFavorite } = useMusic();
  const [search, setSearch] = useState('');

  const filteredSongs = SONGS.filter(song =>
    song.title.toLowerCase().includes(search.toLowerCase()) ||
    song.artist.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-teal-900/50 to-gray-900/50">
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <h2 className="text-2xl font-bold text-white mb-4">For You</h2>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search Song, Artist"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
      </div>

      {/* Song List */}
      <div className="flex-1 overflow-y-auto p-4">
        {filteredSongs.map(song => (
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
        ))}
      </div>
    </div>
  );
};

export default MainPage;
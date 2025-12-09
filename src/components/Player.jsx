import React from 'react';
import { Play, Pause, SkipBack, SkipForward, Heart } from 'lucide-react';
import { useMusic } from '../context/MusicContext';

const Player = () => {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    togglePlay,
    playNext,
    playPrevious,
    seek,
    isFavorite,
    toggleFavorite
  } = useMusic();

  const formatTime = (time) => {
    if (!time || isNaN(time)) return '0:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    seek(percent * duration);
  };

  return (
    <div className="flex flex-col items-center justify-start md:justify-center p-4 sm:p-6 md:p-8 min-h-full overflow-y-auto">
      {/* Album Art */}
      <img
        src={currentTrack.thumbnail}
        alt={currentTrack.title}
        className="w-40 h-40 sm:w-56 sm:h-56 md:w-80 md:h-80 rounded-2xl shadow-2xl mb-3 sm:mb-5 md:mb-8 object-cover flex-shrink-0 mt-2 md:mt-0"
      />

      {/* Track Info */}
      <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2 text-center px-4">
        {currentTrack.title}
      </h1>
      <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-4 sm:mb-6 md:mb-8">
        {currentTrack.artist}
      </p>

      {/* Progress Bar */}
      <div className="w-full max-w-md mb-4 sm:mb-6 px-4">
        <div
          className="h-1.5 sm:h-2 bg-white/20 rounded-full cursor-pointer mb-2 group"
          onClick={handleSeek}
        >
          <div
            className="h-full bg-white rounded-full relative transition-all"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
        <div className="flex justify-between text-xs sm:text-sm text-gray-400">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3 sm:gap-4 md:gap-6 mb-3 sm:mb-4 md:mb-6">
        <button
          onClick={playPrevious}
          className="p-2 sm:p-3 hover:bg-white/10 rounded-full transition-colors"
        >
          <SkipBack className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
        </button>

        <button
          onClick={togglePlay}
          className="p-3 sm:p-4 md:p-5 bg-white hover:bg-gray-100 rounded-full transition-all hover:scale-105"
        >
          {isPlaying ? (
            <Pause className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-black" />
          ) : (
            <Play className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-black ml-0.5 sm:ml-1" />
          )}
        </button>

        <button
          onClick={playNext}
          className="p-2 sm:p-3 hover:bg-white/10 rounded-full transition-colors"
        >
          <SkipForward className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
        </button>
      </div>

      {/* Favorite Button */}
      <button
        onClick={() => toggleFavorite(currentTrack)}
        className="p-2 sm:p-3 hover:bg-white/10 rounded-full transition-colors"
      >
        <Heart
          className={`w-5 h-5 sm:w-6 sm:h-6 ${
            isFavorite(currentTrack.id)
              ? 'fill-red-500 text-red-500'
              : 'text-white'
          }`}
        />
      </button>
    </div>
  );
};

export default Player;
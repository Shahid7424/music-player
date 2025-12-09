/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';
import { SONGS } from '../data/songs';

const MusicContext = createContext(undefined);

export function MusicProvider({ children }) {
  const [currentTrack, setCurrentTrack] = useState(SONGS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Use in-memory state only (no localStorage/sessionStorage)
  const [favorites, setFavorites] = useState([]);
  const [recentlyPlayed, setRecentlyPlayed] = useState([]);

  const audioRef = useRef(new Audio());
  const hasAddedToRecent = useRef(false);

  // Play a specific track
  const playTrack = useCallback((track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
    hasAddedToRecent.current = false;
  }, []);

  // Toggle play/pause
  const togglePlay = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  // Play next track
  const playNext = useCallback(() => {
    const currentIndex = SONGS.findIndex(t => t.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % SONGS.length;
    setCurrentTrack(SONGS[nextIndex]);
    setIsPlaying(true);
    hasAddedToRecent.current = false;
  }, [currentTrack]);

  // Play previous track
  const playPrevious = useCallback(() => {
    const currentIndex = SONGS.findIndex(t => t.id === currentTrack.id);
    const prevIndex = currentIndex === 0 ? SONGS.length - 1 : currentIndex - 1;
    setCurrentTrack(SONGS[prevIndex]);
    setIsPlaying(true);
    hasAddedToRecent.current = false;
  }, [currentTrack]);

  // Seek to specific time
  const seek = useCallback((time) => {
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  }, []);

  // Toggle favorite
  const toggleFavorite = useCallback((track) => {
    setFavorites(prev => {
      const isFav = prev.some(t => t.id === track.id);
      if (isFav) return prev.filter(t => t.id !== track.id);
      return [...prev, track];
    });
  }, []);

  const isFavorite = useCallback(
    (trackId) => favorites.some(t => t.id === trackId),
    [favorites]
  );

  // Audio event listeners
  useEffect(() => {
    const audio = audioRef.current;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => setDuration(audio.duration);

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", playNext);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", playNext);
    };
  }, [playNext]);

  // Load audio when track changes
  useEffect(() => {
    const audio = audioRef.current;
    audio.src = currentTrack.musicUrl;
    audio.load();

    if (isPlaying) {
      audio.play().catch(() => {});
    }
  }, [currentTrack, isPlaying]);

  // Update recently played when track changes
  useEffect(() => {
    if (!hasAddedToRecent.current) {
      hasAddedToRecent.current = true;
      setRecentlyPlayed(prev => {
        const filtered = prev.filter(t => t.id !== currentTrack.id);
        return [currentTrack, ...filtered].slice(0, 10);
      });
    }
  }, [currentTrack, setRecentlyPlayed]);

  // Play/pause effect
  useEffect(() => {
    const audio = audioRef.current;
    if (isPlaying) audio.play().catch(() => {});
    else audio.pause();
  }, [isPlaying]);

  const value = {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    favorites,
    recentlyPlayed,
    playTrack,
    togglePlay,
    playNext,
    playPrevious,
    seek,
    toggleFavorite,
    isFavorite
  };

  return (
    <MusicContext.Provider value={value}>
      {children}
    </MusicContext.Provider>
  );
}

// Hook
export function useMusic() {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error("useMusic must be used within MusicProvider");
  }
  return context;
}
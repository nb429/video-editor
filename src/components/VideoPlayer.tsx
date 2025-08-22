import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, RotateCw, Settings } from 'lucide-react';

interface VideoPlayerProps {
  videoSrc: string | null;
  overlayImage: string | null;
  onVideoClick: () => void;
  resolution: { width: number; height: number };
  orientation: 'landscape' | 'portrait';
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  videoSrc,
  overlayImage,
  onVideoClick,
  resolution,
  orientation,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateTime = () => setCurrentTime(video.currentTime);
    const updateDuration = () => setDuration(video.duration);

    video.addEventListener('timeupdate', updateTime);
    video.addEventListener('loadedmetadata', updateDuration);

    return () => {
      video.removeEventListener('timeupdate', updateTime);
      video.removeEventListener('loadedmetadata', updateDuration);
    };
  }, [videoSrc]);

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;

    const time = parseFloat(e.target.value);
    video.currentTime = time;
    setCurrentTime(time);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;

    const newVolume = parseFloat(e.target.value);
    video.volume = newVolume;
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isMuted) {
      video.volume = volume;
      setIsMuted(false);
    } else {
      video.volume = 0;
      setIsMuted(true);
    }
  };

  const handleVideoClick = () => {
    setShowOverlay(true);
    onVideoClick();
  };

  const handleOverlayClick = () => {
    setShowOverlay(false);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const containerStyle = {
    width: orientation === 'portrait' ? `${resolution.height}px` : `${resolution.width}px`,
    height: orientation === 'portrait' ? `${resolution.width}px` : `${resolution.height}px`,
    maxWidth: '100%',
    maxHeight: '70vh',
  };

  const videoStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover' as const,
    transform: orientation === 'portrait' ? 'rotate(90deg)' : 'none',
  };

  return (
    <div className="relative bg-gray-900 rounded-lg overflow-hidden shadow-2xl">
      <div 
        className="relative mx-auto bg-black flex items-center justify-center"
        style={containerStyle}
      >
        {videoSrc ? (
          <video
            ref={videoRef}
            src={videoSrc}
            className="cursor-pointer transition-transform hover:scale-[1.02]"
            style={videoStyle}
            onClick={handleVideoClick}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            <div className="text-center">
              <Settings className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p>Upload a video to get started</p>
            </div>
          </div>
        )}

        {/* Overlay Image */}
        {showOverlay && overlayImage && (
          <div 
            className="absolute inset-0 bg-black bg-opacity-90 flex items-center justify-center cursor-pointer z-20"
            onClick={handleOverlayClick}
          >
            <div className="relative max-w-full max-h-full p-4">
              <img
                src={overlayImage}
                alt="Overlay"
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              />
              <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
                Click to return
              </div>
            </div>
          </div>
        )}

        {/* Video Controls */}
        {videoSrc && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/50 to-transparent p-4">
            <div className="flex items-center space-x-4 text-white">
              <button
                onClick={togglePlayPause}
                className="hover:text-blue-400 transition-colors p-2"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>

              <div className="flex-1">
                <input
                  type="range"
                  min={0}
                  max={duration || 0}
                  value={currentTime}
                  onChange={handleSeek}
                  className="w-full h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>

              <span className="text-sm tabular-nums">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>

              <button
                onClick={toggleMute}
                className="hover:text-blue-400 transition-colors p-2"
              >
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>

              <div className="w-20">
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.1}
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-full h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Resolution Info */}
      <div className="absolute top-2 left-2 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
        {resolution.width} × {resolution.height} ({orientation})
      </div>
    </div>
  );
};
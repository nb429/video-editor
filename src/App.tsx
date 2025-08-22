import React, { useState } from 'react';
import { Header } from './components/Header';
import { FileUpload } from './components/FileUpload';
import { VideoControls } from './components/VideoControls';
import { VideoPlayer } from './components/VideoPlayer';

function App() {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [resolution, setResolution] = useState({ width: 1920, height: 1080 });
  const [orientation, setOrientation] = useState<'landscape' | 'portrait'>('landscape');

  const handleVideoUpload = (file: File) => {
    setVideoFile(file);
    const url = URL.createObjectURL(file);
    setVideoSrc(url);
  };

  const handleImageUpload = (file: File) => {
    setImageFile(file);
    const url = URL.createObjectURL(file);
    setImageSrc(url);
  };

  const handleRemoveVideo = () => {
    if (videoSrc) URL.revokeObjectURL(videoSrc);
    setVideoFile(null);
    setVideoSrc(null);
  };

  const handleRemoveImage = () => {
    if (imageSrc) URL.revokeObjectURL(imageSrc);
    setImageFile(null);
    setImageSrc(null);
  };

  const handleResolutionChange = (width: number, height: number) => {
    setResolution({ width, height });
  };

  const handleOrientationChange = (newOrientation: 'landscape' | 'portrait') => {
    setOrientation(newOrientation);
  };

  const handleVideoClick = () => {
    // This is handled by the VideoPlayer component
    console.log('Video clicked - showing overlay image');
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Left Column - File Upload */}
          <div className="xl:col-span-1">
            <FileUpload
              onVideoUpload={handleVideoUpload}
              onImageUpload={handleImageUpload}
              videoFile={videoFile}
              imageFile={imageFile}
              onRemoveVideo={handleRemoveVideo}
              onRemoveImage={handleRemoveImage}
            />
          </div>

          {/* Center Column - Video Player */}
          <div className="xl:col-span-1">
            <div className="bg-gray-800 rounded-lg p-6">
              <div className="flex items-center space-x-2 text-white mb-6">
                <h3 className="text-lg font-semibold">Video Preview</h3>
              </div>
              <VideoPlayer
                videoSrc={videoSrc}
                overlayImage={imageSrc}
                onVideoClick={handleVideoClick}
                resolution={resolution}
                orientation={orientation}
              />
              {videoFile && (
                <div className="mt-4 p-4 bg-gray-900 rounded-lg">
                  <h4 className="text-white font-medium mb-2">Instructions</h4>
                  <ul className="text-gray-300 text-sm space-y-1">
                    <li>• Click on the video to view the overlay image</li>
                    <li>• Click on the overlay image to return to video</li>
                    <li>• Use the controls below to adjust resolution and orientation</li>
                    <li>• The video will be resized according to your settings</li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Video Controls */}
          <div className="xl:col-span-1">
            <VideoControls
              resolution={resolution}
              orientation={orientation}
              onResolutionChange={handleResolutionChange}
              onOrientationChange={handleOrientationChange}
            />
          </div>
        </div>

        {/* Footer Information */}
        <div className="mt-12 bg-gray-800 rounded-lg p-6">
          <h3 className="text-white font-semibold mb-4">Features Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="text-blue-400 font-medium mb-2">Video Processing</h4>
              <ul className="text-gray-300 text-sm space-y-1">
                <li>• Real-time resolution changes</li>
                <li>• Portrait/landscape orientation</li>
                <li>• Multiple format support</li>
                <li>• Custom resolution settings</li>
              </ul>
            </div>
            <div>
              <h4 className="text-green-400 font-medium mb-2">Interactive Features</h4>
              <ul className="text-gray-300 text-sm space-y-1">
                <li>• Click-to-view image overlay</li>
                <li>• Smooth transitions</li>
                <li>• Return to video functionality</li>
                <li>• Professional video controls</li>
              </ul>
            </div>
            <div>
              <h4 className="text-orange-400 font-medium mb-2">Professional Tools</h4>
              <ul className="text-gray-300 text-sm space-y-1">
                <li>• Industry-standard presets</li>
                <li>• Social media formats</li>
                <li>• Custom aspect ratios</li>
                <li>• Export-ready processing</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
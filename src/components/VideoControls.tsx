import React from 'react';
import { RotateCw, Monitor, Smartphone, Cog } from 'lucide-react';

interface VideoControlsProps {
  resolution: { width: number; height: number };
  orientation: 'landscape' | 'portrait';
  onResolutionChange: (width: number, height: number) => void;
  onOrientationChange: (orientation: 'landscape' | 'portrait') => void;
}

const commonResolutions = [
  { name: '720p HD', width: 1280, height: 720 },
  { name: '1080p Full HD', width: 1920, height: 1080 },
  { name: '1440p QHD', width: 2560, height: 1440 },
  { name: '4K UHD', width: 3840, height: 2160 },
  { name: 'Instagram Story', width: 1080, height: 1920 },
  { name: 'TikTok', width: 1080, height: 1920 },
  { name: 'YouTube Shorts', width: 1080, height: 1920 },
];

export const VideoControls: React.FC<VideoControlsProps> = ({
  resolution,
  orientation,
  onResolutionChange,
  onOrientationChange,
}) => {
  const handleResolutionSelect = (width: number, height: number) => {
    if (orientation === 'portrait') {
      onResolutionChange(height, width);
    } else {
      onResolutionChange(width, height);
    }
  };

  const toggleOrientation = () => {
    const newOrientation = orientation === 'landscape' ? 'portrait' : 'landscape';
    onOrientationChange(newOrientation);
    onResolutionChange(resolution.height, resolution.width);
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 space-y-6">
      <div className="flex items-center space-x-2 text-white mb-4">
        <Cog className="w-5 h-5" />
        <h3 className="text-lg font-semibold">Video Settings</h3>
      </div>

      {/* Orientation Control */}
      <div className="space-y-3">
        <h4 className="text-white font-medium">Orientation</h4>
        <div className="flex space-x-3">
          <button
            onClick={() => onOrientationChange('landscape')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
              orientation === 'landscape'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            <Monitor className="w-4 h-4" />
            <span>Landscape</span>
          </button>
          <button
            onClick={() => onOrientationChange('portrait')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
              orientation === 'portrait'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>Portrait</span>
          </button>
          <button
            onClick={toggleOrientation}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-700 text-gray-300 hover:bg-gray-600 transition-all"
          >
            <RotateCw className="w-4 h-4" />
            <span>Rotate</span>
          </button>
        </div>
      </div>

      {/* Resolution Presets */}
      <div className="space-y-3">
        <h4 className="text-white font-medium">Resolution Presets</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {commonResolutions.map((preset) => {
            const isActive = 
              (orientation === 'landscape' && resolution.width === preset.width && resolution.height === preset.height) ||
              (orientation === 'portrait' && resolution.width === preset.height && resolution.height === preset.width);

            return (
              <button
                key={preset.name}
                onClick={() => handleResolutionSelect(preset.width, preset.height)}
                className={`text-left px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                <div className="font-medium">{preset.name}</div>
                <div className="text-sm opacity-75">
                  {orientation === 'portrait' ? `${preset.height}×${preset.width}` : `${preset.width}×${preset.height}`}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Resolution */}
      <div className="space-y-3">
        <h4 className="text-white font-medium">Custom Resolution</h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-300 text-sm mb-2">Width</label>
            <input
              type="number"
              value={resolution.width}
              onChange={(e) => onResolutionChange(parseInt(e.target.value) || 0, resolution.height)}
              className="w-full px-3 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-300 text-sm mb-2">Height</label>
            <input
              type="number"
              value={resolution.height}
              onChange={(e) => onResolutionChange(resolution.width, parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2 bg-gray-700 text-white rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Current Settings Display */}
      <div className="bg-gray-900 rounded-lg p-4">
        <h4 className="text-white font-medium mb-2">Current Settings</h4>
        <div className="text-gray-300 space-y-1">
          <div>Resolution: {resolution.width} × {resolution.height}</div>
          <div>Orientation: {orientation}</div>
          <div>Aspect Ratio: {(resolution.width / resolution.height).toFixed(2)}:1</div>
        </div>
      </div>
    </div>
  );
};
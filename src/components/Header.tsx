import React from 'react';
import { Video, Cog, Palette } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-900 border-b border-gray-700 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Video className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Pro Video Editor</h1>
            <p className="text-gray-400 text-sm">Professional video editing and resizing tool</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="hidden sm:flex items-center space-x-2 text-gray-400 text-sm">
            <Cog className="w-4 h-4" />
            <span>Resize & Transform</span>
          </div>
          <div className="hidden sm:flex items-center space-x-2 text-gray-400 text-sm">
            <Palette className="w-4 h-4" />
            <span>Interactive Media</span>
          </div>
        </div>
      </div>
    </header>
  );
};
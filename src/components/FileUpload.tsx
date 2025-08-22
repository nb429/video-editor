import React, { useRef } from 'react';
import { Upload, Video, Image, X } from 'lucide-react';

interface FileUploadProps {
  onVideoUpload: (file: File) => void;
  onImageUpload: (file: File) => void;
  videoFile: File | null;
  imageFile: File | null;
  onRemoveVideo: () => void;
  onRemoveImage: () => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  onVideoUpload,
  onImageUpload,
  videoFile,
  imageFile,
  onRemoveVideo,
  onRemoveImage,
}) => {
  const videoInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('video/')) {
      onVideoUpload(file);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageUpload(file);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 space-y-6">
      <div className="flex items-center space-x-2 text-white mb-4">
        <Upload className="w-5 h-5" />
        <h3 className="text-lg font-semibold">File Upload</h3>
      </div>

      {/* Video Upload */}
      <div className="space-y-3">
        <h4 className="text-white font-medium">Video File</h4>
        {videoFile ? (
          <div className="bg-gray-700 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Video className="w-5 h-5 text-blue-400" />
                <div>
                  <div className="text-white font-medium">{videoFile.name}</div>
                  <div className="text-gray-400 text-sm">{formatFileSize(videoFile.size)}</div>
                </div>
              </div>
              <button
                onClick={onRemoveVideo}
                className="text-red-400 hover:text-red-300 transition-colors p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center">
            <Video className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-300 mb-4">Upload a video file to get started</p>
            <button
              onClick={() => videoInputRef.current?.click()}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Choose Video File
            </button>
            <input
              ref={videoInputRef}
              type="file"
              accept="video/*"
              onChange={handleVideoUpload}
              className="hidden"
            />
            <p className="text-gray-500 text-sm mt-2">Supported formats: MP4, WebM, AVI, MOV</p>
          </div>
        )}
      </div>

      {/* Image Upload */}
      <div className="space-y-3">
        <h4 className="text-white font-medium">Overlay Image (Optional)</h4>
        {imageFile ? (
          <div className="bg-gray-700 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Image className="w-5 h-5 text-green-400" />
                <div>
                  <div className="text-white font-medium">{imageFile.name}</div>
                  <div className="text-gray-400 text-sm">{formatFileSize(imageFile.size)}</div>
                </div>
              </div>
              <button
                onClick={onRemoveImage}
                className="text-red-400 hover:text-red-300 transition-colors p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center">
            <Image className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-300 mb-4">Upload an image to show when video is clicked</p>
            <button
              onClick={() => imageInputRef.current?.click()}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Choose Image File
            </button>
            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <p className="text-gray-500 text-sm mt-2">Supported formats: JPG, PNG, GIF, WebP</p>
          </div>
        )}
      </div>
    </div>
  );
};
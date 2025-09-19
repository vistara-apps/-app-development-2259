import React, { useState, useRef } from 'react';
import { Upload, X, File, CheckCircle } from 'lucide-react';

const AssetUploader = ({ onUpload, onClose }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    handleFiles(files);
  };

  const handleFiles = async (files) => {
    setIsUploading(true);
    
    for (const file of files) {
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const asset = {
        assetName: file.name,
        assetUrl: URL.createObjectURL(file),
        assetType: getFileType(file.type),
      };
      
      onUpload(asset);
      setUploadedFiles(prev => [...prev, { ...asset, file }]);
    }
    
    setIsUploading(false);
  };

  const getFileType = (mimeType) => {
    if (mimeType.startsWith('video/')) return 'video';
    if (mimeType.startsWith('image/')) return 'image';
    if (mimeType.startsWith('audio/')) return 'audio';
    return 'file';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-surface rounded-lg w-full max-w-2xl mx-4 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-xl font-semibold text-text-primary">Upload Assets</h2>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Upload Area */}
        <div className="p-6">
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              isDragOver
                ? 'border-accent bg-accent bg-opacity-10'
                : 'border-gray-600 hover:border-gray-500'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <Upload className="h-12 w-12 mx-auto text-text-secondary mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">
              Drop files here or click to browse
            </h3>
            <p className="text-text-secondary mb-4">
              Supports video, image, and audio files
            </p>
            
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 bg-accent text-bg rounded-md font-medium hover:opacity-80 transition-opacity"
            >
              Browse Files
            </button>
            
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="video/*,image/*,audio/*"
              onChange={handleFileSelect}
              className="hidden"
            />
          </div>

          {/* Upload Progress */}
          {isUploading && (
            <div className="mt-6">
              <div className="flex items-center space-x-2 text-text-primary">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-accent"></div>
                <span>Uploading files...</span>
              </div>
            </div>
          )}

          {/* Uploaded Files */}
          {uploadedFiles.length > 0 && (
            <div className="mt-6">
              <h4 className="text-lg font-medium text-text-primary mb-3">Uploaded Files</h4>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {uploadedFiles.map((file, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-700 rounded-md">
                    <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                    <File className="h-5 w-5 text-text-secondary flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-text-primary truncate">
                        {file.assetName}
                      </p>
                      <p className="text-xs text-text-secondary capitalize">
                        {file.assetType}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-700">
          <button
            onClick={onClose}
            className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onClose}
            disabled={uploadedFiles.length === 0}
            className="px-4 py-2 bg-accent text-bg rounded-md font-medium hover:opacity-80 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssetUploader;
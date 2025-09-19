import React, { useState } from 'react';
import { Upload, File, Image, Video, Music, Trash2, Eye, Download } from 'lucide-react';
import { useApp } from '../context/AppContext';
import AssetUploader from './AssetUploader';

const ASSET_ICONS = {
  video: Video,
  image: Image,
  audio: Music,
  default: File
};

const AssetLibrary = () => {
  const { assets, addAsset } = useApp();
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [showUploader, setShowUploader] = useState(false);

  const getAssetIcon = (type) => {
    return ASSET_ICONS[type] || ASSET_ICONS.default;
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="h-full flex flex-col bg-bg">
      {/* Header */}
      <div className="bg-surface border-b border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h3 className="text-lg font-semibold text-text-primary">Asset Library</h3>
            <span className="text-sm text-text-secondary">
              {assets.length} assets
            </span>
          </div>
          
          <button
            onClick={() => setShowUploader(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-accent text-bg rounded-md font-medium hover:opacity-80 transition-opacity"
          >
            <Upload className="h-4 w-4" />
            <span>Upload Assets</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex">
        {/* Asset Grid */}
        <div className="flex-1 p-4">
          {assets.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {assets.map((asset) => {
                const IconComponent = getAssetIcon(asset.assetType);
                return (
                  <AssetCard
                    key={asset.assetId}
                    asset={asset}
                    icon={IconComponent}
                    isSelected={selectedAsset?.assetId === asset.assetId}
                    onSelect={() => setSelectedAsset(asset)}
                  />
                );
              })}
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center text-text-secondary">
                <Upload className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-semibold mb-2">No Assets Yet</h3>
                <p className="mb-4">Upload your first video, image, or audio file to get started</p>
                <button
                  onClick={() => setShowUploader(true)}
                  className="px-4 py-2 bg-accent text-bg rounded-md font-medium hover:opacity-80 transition-opacity"
                >
                  Upload Assets
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Asset Details Sidebar */}
        {selectedAsset && (
          <div className="w-80 bg-surface border-l border-gray-700 p-4">
            <AssetDetails asset={selectedAsset} onClose={() => setSelectedAsset(null)} />
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUploader && (
        <AssetUploader
          onUpload={addAsset}
          onClose={() => setShowUploader(false)}
        />
      )}
    </div>
  );
};

const AssetCard = ({ asset, icon: Icon, isSelected, onSelect }) => {
  return (
    <div
      className={`bg-surface rounded-lg p-4 cursor-pointer transition-all hover:bg-gray-700 ${
        isSelected ? 'ring-2 ring-accent' : ''
      }`}
      onClick={onSelect}
    >
      <div className="flex flex-col items-center text-center">
        <div className="w-12 h-12 bg-gray-600 rounded-lg flex items-center justify-center mb-3">
          <Icon className="h-6 w-6 text-text-secondary" />
        </div>
        
        <h4 className="text-sm font-medium text-text-primary mb-1 truncate w-full">
          {asset.assetName}
        </h4>
        
        <p className="text-xs text-text-secondary capitalize">
          {asset.assetType}
        </p>
      </div>
    </div>
  );
};

const AssetDetails = ({ asset, onClose }) => {
  const IconComponent = ASSET_ICONS[asset.assetType] || ASSET_ICONS.default;

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">Asset Details</h3>
        <button
          onClick={onClose}
          className="text-text-secondary hover:text-text-primary transition-colors"
        >
          ×
        </button>
      </div>

      <div className="flex-1">
        {/* Preview */}
        <div className="bg-gray-700 rounded-lg p-8 mb-4 flex items-center justify-center">
          <IconComponent className="h-16 w-16 text-text-secondary" />
        </div>

        {/* Details */}
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-text-secondary">Name</label>
            <p className="text-text-primary">{asset.assetName}</p>
          </div>

          <div>
            <label className="text-sm font-medium text-text-secondary">Type</label>
            <p className="text-text-primary capitalize">{asset.assetType}</p>
          </div>

          <div>
            <label className="text-sm font-medium text-text-secondary">Uploaded</label>
            <p className="text-text-primary">{new Date(asset.uploadedAt).toLocaleDateString()}</p>
          </div>

          <div>
            <label className="text-sm font-medium text-text-secondary">URL</label>
            <p className="text-text-primary text-sm break-all">{asset.assetUrl}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 space-y-2">
          <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-600 transition-colors">
            <Eye className="h-4 w-4" />
            <span>Preview</span>
          </button>

          <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-gray-700 text-text-primary rounded-md hover:bg-gray-600 transition-colors">
            <Download className="h-4 w-4" />
            <span>Download</span>
          </button>

          <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors">
            <Trash2 className="h-4 w-4" />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssetLibrary;
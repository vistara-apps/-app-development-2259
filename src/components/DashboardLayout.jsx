import React, { useState } from 'react';
import { 
  Video, 
  Folder, 
  Settings, 
  User,
  Home,
  Play,
  Upload,
  GitBranch
} from 'lucide-react';
import RouteBuilderCanvas from './RouteBuilderCanvas';
import AssetLibrary from './AssetLibrary';
import ScenarioManager from './ScenarioManager';
import { useApp } from '../context/AppContext';

const DashboardLayout = () => {
  const [activeTab, setActiveTab] = useState('canvas');
  const { user, currentProject } = useApp();

  const tabs = [
    { id: 'canvas', label: 'Route Builder', icon: GitBranch },
    { id: 'assets', label: 'Asset Library', icon: Folder },
    { id: 'scenarios', label: 'Scenarios', icon: Video }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'canvas':
        return <RouteBuilderCanvas />;
      case 'assets':
        return <AssetLibrary />;
      case 'scenarios':
        return <ScenarioManager />;
      default:
        return <RouteBuilderCanvas />;
    }
  };

  return (
    <div className="flex h-screen bg-bg">
      {/* Sidebar */}
      <div className="w-64 bg-surface border-r border-gray-700 flex flex-col">
        {/* Header */}
        <div className="p-lg border-b border-gray-700">
          <div className="flex items-center space-x-2">
            <Video className="h-8 w-8 text-accent" />
            <div>
              <h1 className="text-xl font-bold text-text-primary">Route Weaver AI</h1>
              <p className="text-sm text-text-secondary">Video Creation Platform</p>
            </div>
          </div>
        </div>

        {/* Project Info */}
        <div className="p-lg border-b border-gray-700">
          <h2 className="text-lg font-semibold text-text-primary mb-2">{currentProject.projectName}</h2>
          <div className="flex items-center space-x-2 text-text-secondary">
            <User className="h-4 w-4" />
            <span className="text-sm">{user.email}</span>
          </div>
          <div className="mt-2">
            <span className="inline-block px-2 py-1 text-xs bg-accent text-bg rounded-md font-medium">
              {user.subscriptionTier.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-lg">
          <ul className="space-y-2">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <li key={tab.id}>
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary text-white'
                        : 'text-text-secondary hover:text-text-primary hover:bg-gray-700'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{tab.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom Actions */}
        <div className="p-lg border-t border-gray-700">
          <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-md text-text-secondary hover:text-text-primary hover:bg-gray-700 transition-colors">
            <Settings className="h-5 w-5" />
            <span>Settings</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-surface border-b border-gray-700 p-lg">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-text-primary">
                {tabs.find(tab => tab.id === activeTab)?.label}
              </h1>
              <p className="text-text-secondary mt-1">
                {activeTab === 'canvas' && 'Visually design your video sequence'}
                {activeTab === 'assets' && 'Manage your media files and resources'}
                {activeTab === 'scenarios' && 'Create and manage different video variations'}
              </p>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-hidden">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
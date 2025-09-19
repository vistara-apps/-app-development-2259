import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [user] = useState({
    userId: '1',
    email: 'demo@routeweaver.ai',
    subscriptionTier: 'pro'
  });

  const [currentProject, setCurrentProject] = useState({
    projectId: '1',
    userId: '1',
    projectName: 'Demo Project',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });

  const [scenarios, setScenarios] = useState([
    {
      scenarioId: '1',
      projectId: '1',
      scenarioName: 'Main Scenario',
      routeMapData: {
        nodes: [
          { id: 'start', type: 'start', position: { x: 100, y: 50 }, data: { label: 'Start' } },
          { id: 'intro', type: 'video', position: { x: 300, y: 50 }, data: { label: 'Intro Video' } },
          { id: 'content', type: 'content', position: { x: 500, y: 50 }, data: { label: 'Main Content' } },
          { id: 'outro', type: 'video', position: { x: 700, y: 50 }, data: { label: 'Outro Video' } },
          { id: 'end', type: 'end', position: { x: 900, y: 50 }, data: { label: 'End' } }
        ],
        connections: [
          { from: 'start', to: 'intro' },
          { from: 'intro', to: 'content' },
          { from: 'content', to: 'outro' },
          { from: 'outro', to: 'end' }
        ]
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isBranchOf: null
    }
  ]);

  const [currentScenario, setCurrentScenario] = useState(scenarios[0]);

  const [assets, setAssets] = useState([
    {
      assetId: '1',
      projectId: '1',
      assetName: 'intro-video.mp4',
      assetUrl: '/assets/intro-video.mp4',
      assetType: 'video',
      versionHistory: [],
      uploadedAt: new Date().toISOString()
    },
    {
      assetId: '2',
      projectId: '1',
      assetName: 'background-music.mp3',
      assetUrl: '/assets/background-music.mp3',
      assetType: 'audio',
      versionHistory: [],
      uploadedAt: new Date().toISOString()
    },
    {
      assetId: '3',
      projectId: '1',
      assetName: 'logo.png',
      assetUrl: '/assets/logo.png',
      assetType: 'image',
      versionHistory: [],
      uploadedAt: new Date().toISOString()
    }
  ]);

  const [isGenerating, setIsGenerating] = useState(false);

  const updateScenarioRouteMap = (routeMapData) => {
    const updatedScenario = {
      ...currentScenario,
      routeMapData,
      updatedAt: new Date().toISOString()
    };
    setCurrentScenario(updatedScenario);
    setScenarios(prev => prev.map(s => s.scenarioId === currentScenario.scenarioId ? updatedScenario : s));
  };

  const addAsset = (asset) => {
    const newAsset = {
      ...asset,
      assetId: Date.now().toString(),
      projectId: currentProject.projectId,
      uploadedAt: new Date().toISOString(),
      versionHistory: []
    };
    setAssets(prev => [...prev, newAsset]);
  };

  const createScenario = (name, basedOn = null) => {
    const newScenario = {
      scenarioId: Date.now().toString(),
      projectId: currentProject.projectId,
      scenarioName: name,
      routeMapData: basedOn ? basedOn.routeMapData : {
        nodes: [
          { id: 'start', type: 'start', position: { x: 100, y: 50 }, data: { label: 'Start' } }
        ],
        connections: []
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isBranchOf: basedOn?.scenarioId || null
    };
    setScenarios(prev => [...prev, newScenario]);
    setCurrentScenario(newScenario);
  };

  const generateVideo = async () => {
    setIsGenerating(true);
    // Simulate AI video generation
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsGenerating(false);
    alert('Video generated successfully! (This is a demo)');
  };

  const value = {
    user,
    currentProject,
    setCurrentProject,
    scenarios,
    currentScenario,
    setCurrentScenario,
    assets,
    isGenerating,
    updateScenarioRouteMap,
    addAsset,
    createScenario,
    generateVideo
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
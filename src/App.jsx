import React, { useState } from 'react';
import DashboardLayout from './components/DashboardLayout';
import { AppProvider } from './context/AppContext';

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <DashboardLayout />
      </div>
    </AppProvider>
  );
}

export default App;
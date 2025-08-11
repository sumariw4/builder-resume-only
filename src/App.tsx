import React, { useState, useCallback } from 'react';
import { DragDropProvider } from './contexts/DragDropContext';
import { ResumeProvider } from './contexts/ResumeContext';
import Sidebar from './components/Sidebar/Sidebar';
import BuilderCanvas from './components/Builder/BuilderCanvas';
import PreviewPanel from './components/Preview/PreviewPanel';
import ValidationPanel from './components/Validation/ValidationPanel';
import TopBar from './components/TopBar/TopBar';

function App() {
  const [activePanel, setActivePanel] = useState<'builder' | 'preview' | 'validation'>('builder');

  return (
    <ResumeProvider>
      <DragDropProvider>
        <div className="min-h-screen bg-slate-50">
          <TopBar />
          
          <div className="flex h-screen">
            <Sidebar activePanel={activePanel} setActivePanel={setActivePanel} />
            
            <main className="flex-1 flex">
              <div className="flex-1 bg-white border-r border-slate-200">
                {activePanel === 'builder' && <BuilderCanvas />}
                {activePanel === 'preview' && <PreviewPanel />}
                {activePanel === 'validation' && <ValidationPanel />}
              </div>
            </main>
          </div>
        </div>
      </DragDropProvider>
    </ResumeProvider>
  );
}

export default App;
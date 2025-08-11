import React from 'react';
import { FileText, Eye, CheckCircle } from 'lucide-react';
import ComponentLibrary from './ComponentLibrary';

interface SidebarProps {
  activePanel: 'builder' | 'preview' | 'validation';
  setActivePanel: (panel: 'builder' | 'preview' | 'validation') => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePanel, setActivePanel }) => {
  return (
    <aside className="w-80 bg-white border-r border-slate-200 flex flex-col">
      {/* Panel Tabs */}
      <div className="border-b border-slate-200">
        <div className="flex">
          <button
            onClick={() => setActivePanel('builder')}
            className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 text-sm font-medium transition-colors ${
              activePanel === 'builder'
                ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Builder</span>
          </button>
          
          <button
            onClick={() => setActivePanel('preview')}
            className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 text-sm font-medium transition-colors ${
              activePanel === 'preview'
                ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>Preview</span>
          </button>
          
          <button
            onClick={() => setActivePanel('validation')}
            className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 text-sm font-medium transition-colors ${
              activePanel === 'validation'
                ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            <span>Validation</span>
          </button>
        </div>
      </div>
      
      {/* Content for Builder Panel */}
      {activePanel === 'builder' && (
        <div className="flex-1 overflow-y-auto">
          <ComponentLibrary />
        </div>
      )}
      
      {/* Content for Preview Panel */}
      {activePanel === 'preview' && (
        <div className="flex-1 overflow-y-auto">
          <div className="p-4">
            <h3 className="text-sm font-semibold text-slate-900 mb-4">Choose Template Style</h3>
            
            <div className="grid grid-cols-1 gap-3">
              {/* Template selector will be moved here */}
            </div>
            
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs text-blue-800">
                💡 Each template is optimized for different industries and career levels
              </p>
            </div>
          </div>
        </div>
      )}
      
      {/* Content for Validation Panel */}
      {activePanel === 'validation' && (
        <div className="flex-1 p-4">
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Validation Mode</h3>
            <p className="text-sm text-slate-600">
              Get real-time feedback on your resume's ATS compatibility and content quality.
            </p>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
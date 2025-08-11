import React, { useState } from 'react';
import { FileText, Download, Save, Share2, Undo, Redo, BarChart3, CheckCircle, Layers, Palette } from 'lucide-react';
import { useResume } from '../../contexts/ResumeContext';

const TopBar: React.FC = () => {
  const { resumeData } = useResume();
  const [showStats, setShowStats] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Resume link copied to clipboard!');
  };

  const handleExport = () => {
    const exportOptions = ['PDF', 'Word Document', 'JSON', 'HTML'];
    const choice = prompt(`Choose export format:\n${exportOptions.map((opt, i) => `${i + 1}. ${opt}`).join('\n')}\n\nNote: Different templates may have varying export compatibility.`);
    if (choice) {
      alert(`Exporting as ${exportOptions[parseInt(choice) - 1] || 'PDF'}...`);
    }
  };

  const handleSave = () => {
    alert('Resume saved successfully!');
  };

  return (
    <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 relative">
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2">
          <FileText className="w-7 h-7 text-blue-600" />
          <h1 className="text-lg font-bold text-slate-900">Resume Builder Pro</h1>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {/* Stats Button */}
        <div className="relative">
          <button
            onClick={() => setShowStats(!showStats)}
            className="flex items-center space-x-2 px-3 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
          >
            <BarChart3 className="w-4 h-4" />
            <span className="text-sm font-medium">Stats</span>
          </button>
          
          {showStats && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-slate-200 rounded-lg shadow-lg p-4 z-50">
              <h3 className="font-semibold text-slate-900 mb-3">Resume Statistics</h3>
              
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-slate-50 p-3 rounded-lg">
                  <div className="flex items-center space-x-2 mb-1">
                    <CheckCircle className={`w-4 h-4 ${resumeData.atsScore >= 85 ? 'text-green-500' : resumeData.atsScore >= 70 ? 'text-amber-500' : 'text-red-500'}`} />
                    <span className="text-sm font-medium text-slate-700">ATS Score</span>
                  </div>
                  <div className="text-2xl font-bold text-slate-900">{resumeData.atsScore}%</div>
                  <div className="text-xs text-slate-500">Compatibility</div>
                </div>
                
                <div className="bg-slate-50 p-3 rounded-lg">
                  <div className="flex items-center space-x-2 mb-1">
                    <CheckCircle className={`w-4 h-4 ${resumeData.qualityScore >= 85 ? 'text-green-500' : resumeData.qualityScore >= 70 ? 'text-amber-500' : 'text-red-500'}`} />
                    <span className="text-sm font-medium text-slate-700">Quality</span>
                  </div>
                  <div className="text-2xl font-bold text-slate-900">{resumeData.qualityScore}%</div>
                  <div className="text-xs text-slate-500">Content Quality</div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center space-x-2">
                  <Layers className="w-4 h-4 text-purple-500" />
                  <span className="text-sm text-slate-600">Sections:</span>
                  <span className="font-semibold text-slate-900">{resumeData.sections.length}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Palette className="w-4 h-4 text-indigo-500" />
                  <span className="text-sm text-slate-600">Template:</span>
                  <span className="font-semibold text-slate-900 capitalize">{resumeData.template}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex items-center border border-slate-200 rounded-md">
            <button
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors"
              title="Undo"
            >
              <Undo className="w-4 h-4" />
            </button>
            <button
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors border-l border-slate-200"
              title="Redo"
            >
              <Redo className="w-4 h-4" />
            </button>
          </div>
          
          <button
            onClick={handleSave}
            className="flex items-center space-x-2 px-3 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
          >
            <Save className="w-4 h-4" />
            <span className="text-sm">Save</span>
          </button>
          
          <button
            onClick={handleShare}
            className="flex items-center space-x-2 px-3 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
          >
            <Share2 className="w-4 h-4" />
            <span className="text-sm">Share</span>
          </button>
          
          <button
            onClick={handleExport}
            className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-md transition-colors shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span className="text-sm">Export</span>
          </button>
        </div>
      </div>
      
      {/* Backdrop for stats dropdown */}
      {showStats && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowStats(false)}
        />
      )}
    </header>
  );
};

export default TopBar;
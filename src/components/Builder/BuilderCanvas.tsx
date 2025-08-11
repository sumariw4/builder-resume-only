import React from 'react';
import { FileText } from 'lucide-react';
import { useDragDrop } from '../../contexts/DragDropContext';
import { useResume } from '../../contexts/ResumeContext';
import DroppableArea from './DroppableArea';
import SectionEditor from './SectionEditor';

const BuilderCanvas: React.FC = () => {
  const { isDragging } = useDragDrop();
  const { resumeData } = useResume();

  return (
    <div className="h-full flex flex-col">

      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-4xl mx-auto space-y-4">
          {resumeData.sections.length === 0 ? (
            <DroppableArea
              onDrop={() => {}}
              className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
                isDragging 
                  ? 'border-blue-400 bg-blue-50' 
                  : 'border-slate-300 bg-slate-50'
              }`}
            >
              <div className="text-slate-500">
                <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">Start Building Your Resume</p>
                <p className="text-sm mb-4">Drag components from the sidebar to get started</p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-left max-w-md mx-auto">
                  <h4 className="font-semibold text-blue-900 mb-2">Quick Start Tips:</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Start with Personal Information</li>
                    <li>• Add Work Experience and Education</li>
                    <li>• Include Skills and Professional Summary</li>
                    <li>• Use the Preview tab to see your resume</li>
                  </ul>
                </div>
              </div>
            </DroppableArea>
          ) : (
            <div className="space-y-4">
              {resumeData.sections
                .sort((a, b) => a.order - b.order)
                .map((section, index) => (
                  <SectionEditor
                    key={section.id}
                    section={section}
                    index={index}
                  />
                ))}
              
              <DroppableArea
                onDrop={() => {}}
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  isDragging 
                    ? 'border-blue-400 bg-blue-50' 
                    : 'border-slate-300 bg-slate-50'
                }`}
              >
                <p className="text-slate-500">Drop new components here</p>
              </DroppableArea>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BuilderCanvas;
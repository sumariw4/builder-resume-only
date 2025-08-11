import React from 'react';
import { useResume } from '../../contexts/ResumeContext';

const TemplateSelector: React.FC = () => {
  const { resumeData, setTemplate } = useResume();

  const templates = [
    { id: 'modern', name: 'Modern', description: 'Clean and contemporary' },
    { id: 'classic', name: 'Classic', description: 'Traditional and professional' },
    { id: 'professional', name: 'Professional', description: 'Executive and formal', color: 'bg-indigo-600' },
    { id: 'creative', name: 'Creative', description: 'Bold and innovative', color: 'bg-purple-500' },
    { id: 'minimal', name: 'Minimal', description: 'Simple and elegant', color: 'bg-slate-500' },
    { id: 'business', name: 'Business', description: 'Corporate and structured', color: 'bg-gray-800' },
    { id: 'tech', name: 'Tech', description: 'Developer-focused design', color: 'bg-green-600' },
  ];

  return (
    <div className="p-4">
      <h3 className="text-sm font-semibold text-slate-900 mb-4">Choose Template Style</h3>
      
      <div className="grid grid-cols-1 gap-3">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => !template.disabled && setTemplate(template.id)}
            disabled={template.disabled}
            className={`p-4 rounded-lg border text-left transition-all relative overflow-hidden ${
              resumeData.template === template.id
                ? 'border-blue-500 bg-blue-50 text-blue-900 shadow-sm'
                : template.disabled
                ? 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                : 'border-slate-200 bg-white hover:border-blue-300 hover:shadow-sm text-slate-700 cursor-pointer'
            }`}
          >
            {!template.disabled && (
              <div className={`absolute top-0 left-0 w-1 h-full ${template.color || 'bg-blue-600'}`}></div>
            )}
            <div className="font-medium text-slate-900">{template.name}</div>
            <div className={`text-xs mt-1 ${template.disabled ? 'text-slate-400' : 'text-slate-500'}`}>
              {template.description}
            </div>
          </button>
        ))}
      </div>
      
      <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-xs text-blue-800">
          💡 Each template is optimized for different industries and career levels
        </p>
      </div>
    </div>
  );
};

export default TemplateSelector;
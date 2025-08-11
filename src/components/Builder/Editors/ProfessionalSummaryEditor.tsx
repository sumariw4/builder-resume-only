import React from 'react';
import { ResumeSection, useResume } from '../../../contexts/ResumeContext';

interface ProfessionalSummaryEditorProps {
  section: ResumeSection;
}

const ProfessionalSummaryEditor: React.FC<ProfessionalSummaryEditorProps> = ({ section }) => {
  const { updateSection } = useResume();

  const handleChange = (value: string) => {
    updateSection(section.id, {
      content: { ...section.content, summary: value }
    });
  };

  const wordCount = section.content.summary?.split(' ').filter((word: string) => word.length > 0).length || 0;
  const isOptimal = wordCount >= 50 && wordCount <= 150;

  return (
    <div className="p-4 space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Professional Summary
        </label>
        <textarea
          value={section.content.summary || ''}
          onChange={(e) => handleChange(e.target.value)}
          rows={6}
          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Write a compelling professional summary that highlights your key achievements, skills, and career objectives. Focus on what makes you unique and valuable to employers..."
        />
        
        <div className="flex justify-between items-center mt-2">
          <div className={`text-sm ${isOptimal ? 'text-green-600' : 'text-amber-600'}`}>
            {wordCount} words {isOptimal ? '(Optimal)' : '(Recommended: 50-150 words)'}
          </div>
          
          <div className="text-xs text-slate-500">
            💡 Include 2-3 key achievements and your career focus
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
        <h4 className="text-sm font-semibold text-blue-900 mb-2">Writing Tips:</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Start with your years of experience and area of expertise</li>
          <li>• Highlight 2-3 key achievements with quantifiable results</li>
          <li>• Mention relevant skills that match the job requirements</li>
          <li>• End with your career objective or what you're seeking</li>
        </ul>
      </div>
    </div>
  );
};

export default ProfessionalSummaryEditor;
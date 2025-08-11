import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { ResumeSection, useResume } from '../../../contexts/ResumeContext';

interface Education {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  gpa: string;
  location: string;
  honors: string[];
}

interface EducationEditorProps {
  section: ResumeSection;
}

const EducationEditor: React.FC<EducationEditorProps> = ({ section }) => {
  const { updateSection } = useResume();
  const [degrees, setDegrees] = useState<Education[]>(
    section.content.degrees || []
  );

  const addDegree = () => {
    const newDegree: Education = {
      id: `edu-${Date.now()}`,
      institution: '',
      degree: '',
      fieldOfStudy: '',
      startDate: '',
      endDate: '',
      gpa: '',
      location: '',
      honors: [],
    };
    
    const updatedDegrees = [...degrees, newDegree];
    setDegrees(updatedDegrees);
    updateSection(section.id, {
      content: { ...section.content, degrees: updatedDegrees }
    });
  };

  const removeDegree = (id: string) => {
    const updatedDegrees = degrees.filter(deg => deg.id !== id);
    setDegrees(updatedDegrees);
    updateSection(section.id, {
      content: { ...section.content, degrees: updatedDegrees }
    });
  };

  const updateDegree = (id: string, field: string, value: any) => {
    const updatedDegrees = degrees.map(deg =>
      deg.id === id ? { ...deg, [field]: value } : deg
    );
    setDegrees(updatedDegrees);
    updateSection(section.id, {
      content: { ...section.content, degrees: updatedDegrees }
    });
  };

  return (
    <div className="p-4 space-y-6">
      {degrees.map((degree) => (
        <div key={degree.id} className="border border-slate-200 rounded-lg p-4 space-y-4">
          <div className="flex justify-between items-start">
            <h4 className="font-medium text-slate-900">Education</h4>
            <button
              onClick={() => removeDegree(degree.id)}
              className="p-1 text-slate-400 hover:text-red-600 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Institution *
              </label>
              <input
                type="text"
                value={degree.institution}
                onChange={(e) => updateDegree(degree.id, 'institution', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="University of Technology"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Degree *
              </label>
              <input
                type="text"
                value={degree.degree}
                onChange={(e) => updateDegree(degree.id, 'degree', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Bachelor of Science"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Field of Study
              </label>
              <input
                type="text"
                value={degree.fieldOfStudy}
                onChange={(e) => updateDegree(degree.id, 'fieldOfStudy', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Computer Science"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Location
              </label>
              <input
                type="text"
                value={degree.location}
                onChange={(e) => updateDegree(degree.id, 'location', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Boston, MA"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Start Date
              </label>
              <input
                type="month"
                value={degree.startDate}
                onChange={(e) => updateDegree(degree.id, 'startDate', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                End Date
              </label>
              <input
                type="month"
                value={degree.endDate}
                onChange={(e) => updateDegree(degree.id, 'endDate', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">
                GPA (Optional)
              </label>
              <input
                type="text"
                value={degree.gpa}
                onChange={(e) => updateDegree(degree.id, 'gpa', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="3.8/4.0"
              />
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={addDegree}
        className="w-full flex items-center justify-center space-x-2 py-3 border-2 border-dashed border-slate-300 rounded-lg text-slate-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
      >
        <Plus className="w-4 h-4" />
        <span>Add Education</span>
      </button>
    </div>
  );
};

export default EducationEditor;
import React from 'react';
import { User, Briefcase, GraduationCap, Award, Code, FileText, Globe } from 'lucide-react';
import DraggableComponent from './DraggableComponent';

const ComponentLibrary: React.FC = () => {
  const components = [
    {
      id: 'personal-info',
      type: 'personal-info',
      title: 'Personal Information',
      icon: User,
      description: 'Contact details and basic info',
      required: true,
    },
    {
      id: 'professional-summary',
      type: 'professional-summary',
      title: 'Professional Summary',
      icon: FileText,
      description: 'Brief overview of your career',
      required: false,
    },
    {
      id: 'work-experience',
      type: 'work-experience',
      title: 'Work Experience',
      icon: Briefcase,
      description: 'Employment history and achievements',
      required: true,
    },
    {
      id: 'education',
      type: 'education',
      title: 'Education',
      icon: GraduationCap,
      description: 'Academic background',
      required: true,
    },
    {
      id: 'skills',
      type: 'skills',
      title: 'Skills',
      icon: Code,
      description: 'Technical and soft skills',
      required: false,
    },
    {
      id: 'certifications',
      type: 'certifications',
      title: 'Certifications',
      icon: Award,
      description: 'Professional certifications',
      required: false,
    },
    {
      id: 'projects',
      type: 'projects',
      title: 'Projects',
      icon: Globe,
      description: 'Notable projects and portfolio',
      required: false,
    },
  ];

  return (
    <div className="p-4">
      <h3 className="text-sm font-semibold text-slate-900 mb-4">Resume Components</h3>
      
      <div className="space-y-3">
        {components.map((component) => (
          <DraggableComponent
            key={component.id}
            component={component}
          />
        ))}
      </div>
      
      <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
        <p className="text-xs text-green-800">
          💡 Drag components to the canvas area to start building your resume
        </p>
      </div>
    </div>
  );
};

export default ComponentLibrary;
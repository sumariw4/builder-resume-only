import React, { useState } from 'react';
import { Edit3, Trash2, GripVertical } from 'lucide-react';
import { ResumeSection, useResume } from '../../contexts/ResumeContext';
import PersonalInfoEditor from './Editors/PersonalInfoEditor';
import WorkExperienceEditor from './Editors/WorkExperienceEditor';
import EducationEditor from './Editors/EducationEditor';
import SkillsEditor from './Editors/SkillsEditor';
import ProfessionalSummaryEditor from './Editors/ProfessionalSummaryEditor';
import ProjectsEditor from './Editors/ProjectsEditor';
import CertificationsEditor from './Editors/CertificationsEditor';

interface SectionEditorProps {
  section: ResumeSection;
  index: number;
}

const SectionEditor: React.FC<SectionEditorProps> = ({ section, index }) => {
  const [isEditing, setIsEditing] = useState(false);
  const { removeSection, updateSection } = useResume();

  const handleRemove = () => {
    if (window.confirm('Are you sure you want to remove this section?')) {
      removeSection(section.id);
    }
  };

  const renderEditor = () => {
    if (!isEditing) return null;

    switch (section.type) {
      case 'personal-info':
        return <PersonalInfoEditor section={section} />;
      case 'professional-summary':
        return <ProfessionalSummaryEditor section={section} />;
      case 'work-experience':
        return <WorkExperienceEditor section={section} />;
      case 'education':
        return <EducationEditor section={section} />;
      case 'skills':
        return <SkillsEditor section={section} />;
      case 'projects':
        return <ProjectsEditor section={section} />;
      case 'certifications':
        return <CertificationsEditor section={section} />;
      default:
        return (
          <div className="p-4 bg-slate-50 rounded-lg">
            <p className="text-sm text-slate-600">Editor for {section.type} coming soon...</p>
          </div>
        );
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
      <div className="flex items-center justify-between p-4 bg-slate-50 border-b border-slate-200">
        <div className="flex items-center space-x-3">
          <GripVertical className="w-4 h-4 text-slate-400 cursor-move" />
          <h3 className="font-medium text-slate-900">{section.title}</h3>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`p-2 rounded-md transition-colors ${
              isEditing 
                ? 'bg-blue-100 text-blue-600' 
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Edit3 className="w-4 h-4" />
          </button>
          
          <button
            onClick={handleRemove}
            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {renderEditor()}
    </div>
  );
};

export default SectionEditor;
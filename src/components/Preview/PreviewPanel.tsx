import React from 'react';
import { useResume } from '../../contexts/ResumeContext';
import TemplateSelector from '../Sidebar/TemplateSelector';

const PreviewPanel: React.FC = () => {
  return (
    <div className="h-full overflow-y-auto">
      <TemplateSelector />
    </div>
  );
};

export default PreviewPanel;
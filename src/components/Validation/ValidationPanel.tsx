import React from 'react';
import { useResume } from '../../contexts/ResumeContext';
import ATSValidation from './ATSValidation';
import QualityValidation from './QualityValidation';
import ValidationSummary from './ValidationSummary';

const ValidationPanel: React.FC = () => {
  const { resumeData } = useResume();

  return (
    <div className="h-full flex flex-col">

      <div className="flex-1 p-4 overflow-y-auto space-y-6">
        <ValidationSummary />
        <ATSValidation />
        <QualityValidation />
      </div>
    </div>
  );
};

export default ValidationPanel;
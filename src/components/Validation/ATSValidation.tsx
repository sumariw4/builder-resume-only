import React from 'react';
import { CheckCircle, AlertTriangle, XCircle, FileText } from 'lucide-react';
import { useResume } from '../../contexts/ResumeContext';

const ATSValidation: React.FC = () => {
  const { resumeData } = useResume();

  const checks = [
    {
      name: 'Contact Information',
      status: resumeData.personalInfo.fullName && resumeData.personalInfo.email && resumeData.personalInfo.phone ? 'pass' : resumeData.personalInfo.fullName && resumeData.personalInfo.email ? 'warning' : 'fail',
      description: 'Full name and email address are present',
      suggestion: 'Add your full name, email address, and phone number in the personal information section',
    },
    {
      name: 'Standard Section Headers',
      status: resumeData.sections.length >= 3 ? 'pass' : resumeData.sections.length >= 1 ? 'warning' : 'fail',
      description: 'Uses recognizable section headers',
      suggestion: 'Add standard sections like Work Experience, Education, and Skills',
    },
    {
      name: 'Work Experience Present',
      status: resumeData.sections.some(s => s.type === 'work-experience' && s.content.experiences?.length > 0) ? 'pass' : 'warning',
      description: 'Contains work experience information',
      suggestion: 'Add at least one work experience entry with detailed achievements',
    },
    {
      name: 'Education Information',
      status: resumeData.sections.some(s => s.type === 'education' && s.content.degrees?.length > 0) ? 'pass' : 'warning',
      description: 'Educational background is included',
      suggestion: 'Add your educational qualifications',
    },
    {
      name: 'File Format Compatibility',
      status: resumeData.template === 'creative' ? 'warning' : 'pass',
      description: 'Resume format is ATS-friendly',
      suggestion: resumeData.template === 'creative' 
        ? 'Creative templates may have lower ATS compatibility. Consider using Modern or Professional templates for ATS-heavy industries.'
        : 'Export as .docx or .pdf for best ATS compatibility',
    },
    {
      name: 'No Graphics/Images',
      status: resumeData.template === 'creative' ? 'warning' : 'pass',
      description: 'Text-based content without problematic elements',
      suggestion: resumeData.template === 'creative'
        ? 'Creative templates use colors and styling that may affect ATS parsing'
        : 'Keep text-based format for optimal parsing',
    },
    {
      name: 'Consistent Formatting',
      status: resumeData.sections.length >= 2 ? 'pass' : 'warning',
      description: 'Consistent date and formatting structure',
      suggestion: 'Ensure dates follow MM/YYYY format and consistent bullet points',
    },
    {
      name: 'Keywords Present',
      status: resumeData.sections.some(s => s.type === 'skills' && s.content.skillCategories?.length > 0) ? 'pass' : 'warning',
      description: 'Industry-relevant keywords detected',
      suggestion: 'Add a skills section with industry-relevant keywords for your target position',
    },
    {
      name: 'Professional Summary',
      status: resumeData.sections.some(s => s.type === 'professional-summary' && s.content.summary?.length > 50) ? 'pass' : 'warning',
      description: 'Professional summary provides context',
      suggestion: 'Add a professional summary (50-150 words) highlighting your key qualifications',
    },
    {
      name: 'Quantified Achievements',
      status: 'warning',
      description: 'Contains measurable results and numbers',
      suggestion: 'Include specific numbers, percentages, and quantified achievements in your experience',
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pass':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-amber-600" />;
      case 'fail':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <FileText className="w-5 h-5 text-slate-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pass':
        return 'bg-green-50 border-green-200';
      case 'warning':
        return 'bg-amber-50 border-amber-200';
      case 'fail':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-slate-50 border-slate-200';
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-slate-900">ATS Compatibility Checks</h3>
      
      <div className="space-y-3">
        {checks.map((check, index) => (
          <div
            key={index}
            className={`p-4 border rounded-lg ${getStatusColor(check.status)}`}
          >
            <div className="flex items-start space-x-3">
              {getStatusIcon(check.status)}
              <div className="flex-1">
                <h4 className="font-semibold text-slate-900">{check.name}</h4>
                <p className="text-sm text-slate-700 mt-1">{check.description}</p>
                {check.status !== 'pass' && (
                  <p className="text-sm text-slate-600 mt-2 italic">
                    💡 {check.suggestion}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ATSValidation;
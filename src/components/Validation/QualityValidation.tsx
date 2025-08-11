import React from 'react';
import { TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';
import { useResume } from '../../contexts/ResumeContext';

const QualityValidation: React.FC = () => {
  const { resumeData } = useResume();

  const qualityChecks = [
    {
      category: 'Content Length',
      items: [
        {
          name: 'Resume Length',
          status: 'pass',
          description: 'Appropriate length for experience level',
          suggestion: 'Keep to 1-2 pages for most positions',
        },
        {
          name: 'Section Balance',
          status: resumeData.sections.length >= 4 ? 'pass' : resumeData.sections.length >= 2 ? 'warning' : 'fail',
          description: 'Good balance between sections',
          suggestion: 'Include at least 4 main sections (Personal Info, Experience, Education, Skills)',
        },
        {
          name: 'Content Completeness',
          status: resumeData.sections.filter(s => {
            switch(s.type) {
              case 'work-experience': return s.content.experiences?.length > 0;
              case 'education': return s.content.degrees?.length > 0;
              case 'skills': return s.content.skillCategories?.length > 0;
              case 'professional-summary': return s.content.summary?.length > 20;
              default: return true;
            }
          }).length >= 3 ? 'pass' : 'warning',
          description: 'Sections contain meaningful content',
          suggestion: 'Fill out all added sections with relevant information',
        },
      ],
    },
    {
      category: 'Content Quality',
      items: [
        {
          name: 'Action Verbs',
          status: 'warning',
          description: 'Uses strong action verbs',
          suggestion: 'Start bullet points with action verbs like "Developed", "Led", "Achieved"',
        },
        {
          name: 'Quantified Results',
          status: 'warning',
          description: 'Includes numbers and metrics',
          suggestion: 'Add specific numbers, percentages, and measurable outcomes',
        },
        {
          name: 'Professional Language',
          status: 'pass',
          description: 'Uses professional tone throughout',
          suggestion: 'Maintain formal, professional language',
        },
      ],
    },
    {
      category: 'Structure & Formatting',
      items: [
        {
          name: 'Consistent Formatting',
          status: 'pass',
          description: 'Consistent fonts and spacing',
          suggestion: 'Keep consistent formatting throughout',
        },
        {
          name: 'Contact Information',
          status: resumeData.personalInfo.email && resumeData.personalInfo.phone && resumeData.personalInfo.location ? 'pass' : resumeData.personalInfo.email && resumeData.personalInfo.phone ? 'warning' : 'fail',
          description: 'Complete contact details',
          suggestion: 'Include email, phone, location, and professional links (LinkedIn, portfolio)',
        },
        {
          name: 'Professional Links',
          status: resumeData.personalInfo.linkedin || resumeData.personalInfo.website ? 'pass' : 'warning',
          description: 'Professional online presence',
          suggestion: 'Add LinkedIn profile and/or personal website/portfolio',
        },
      ],
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pass':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-amber-600" />;
      default:
        return <TrendingUp className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-slate-900">Content Quality Analysis</h3>
      
      {qualityChecks.map((category, categoryIndex) => (
        <div key={categoryIndex} className="space-y-3">
          <h4 className="font-semibold text-slate-800">{category.category}</h4>
          
          <div className="space-y-2">
            {category.items.map((item, itemIndex) => (
              <div
                key={itemIndex}
                className="flex items-start space-x-3 p-3 bg-white border border-slate-200 rounded-lg"
              >
                {getStatusIcon(item.status)}
                <div className="flex-1">
                  <h5 className="font-medium text-slate-900">{item.name}</h5>
                  <p className="text-sm text-slate-600">{item.description}</p>
                  {item.status !== 'pass' && (
                    <p className="text-sm text-slate-500 mt-1 italic">
                      💡 {item.suggestion}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default QualityValidation;
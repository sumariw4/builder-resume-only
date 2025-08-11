import React from 'react';
import { CheckCircle, AlertCircle, XCircle } from 'lucide-react';
import { useResume } from '../../contexts/ResumeContext';

const ValidationSummary: React.FC = () => {
  const { resumeData } = useResume();

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-green-600';
    if (score >= 70) return 'text-amber-600';
    return 'text-red-600';
  };

  const getScoreIcon = (score: number) => {
    if (score >= 85) return CheckCircle;
    if (score >= 70) return AlertCircle;
    return XCircle;
  };

  const getScoreBackground = (score: number) => {
    if (score >= 85) return 'bg-green-50 border-green-200';
    if (score >= 70) return 'bg-amber-50 border-amber-200';
    return 'bg-red-50 border-red-200';
  };

  const ATSIcon = getScoreIcon(resumeData.atsScore);
  const QualityIcon = getScoreIcon(resumeData.qualityScore);

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-slate-900">Validation Summary</h3>
      
      <div className="grid grid-cols-2 gap-4">
        <div className={`p-4 border rounded-lg ${getScoreBackground(resumeData.atsScore)}`}>
          <div className="flex items-center space-x-3">
            <ATSIcon className={`w-6 h-6 ${getScoreColor(resumeData.atsScore)}`} />
            <div>
              <h4 className="font-semibold text-slate-900">ATS Compatibility</h4>
              <p className={`text-2xl font-bold ${getScoreColor(resumeData.atsScore)}`}>
                {resumeData.atsScore}%
              </p>
            </div>
          </div>
          <p className="text-sm text-slate-600 mt-2">
            How well your resume will be parsed by ATS systems
          </p>
        </div>

        <div className={`p-4 border rounded-lg ${getScoreBackground(resumeData.qualityScore)}`}>
          <div className="flex items-center space-x-3">
            <QualityIcon className={`w-6 h-6 ${getScoreColor(resumeData.qualityScore)}`} />
            <div>
              <h4 className="font-semibold text-slate-900">Content Quality</h4>
              <p className={`text-2xl font-bold ${getScoreColor(resumeData.qualityScore)}`}>
                {resumeData.qualityScore}%
              </p>
            </div>
          </div>
          <p className="text-sm text-slate-600 mt-2">
            Overall content quality and professional standards
          </p>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-semibold text-blue-900 mb-2">Quick Tips</h4>
        <div className="text-sm text-blue-800 space-y-1">
          <p className="font-medium mb-2">For {resumeData.template} template:</p>
          <ul className="space-y-1">
            <li>• Use action verbs to start bullet points</li>
            <li>• Quantify achievements with numbers when possible</li>
            {resumeData.template === 'creative' && (
              <li>• Consider switching to Professional template for ATS-heavy industries</li>
            )}
            {resumeData.template === 'tech' && (
              <li>• Include relevant programming languages and frameworks</li>
            )}
            {resumeData.template === 'business' && (
              <li>• Focus on leadership and business impact metrics</li>
            )}
            <li>• Include relevant keywords for your target position</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ValidationSummary;
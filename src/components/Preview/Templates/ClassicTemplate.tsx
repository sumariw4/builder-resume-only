import React from 'react';
import { ResumeData } from '../../../contexts/ResumeContext';
import { Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react';

interface ClassicTemplateProps {
  data: ResumeData;
}

const ClassicTemplate: React.FC<ClassicTemplateProps> = ({ data }) => {
  const { personalInfo, sections } = data;

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

  const renderSection = (section: any) => {
    switch (section.type) {
      case 'professional-summary':
        return (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide">
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {section.content.summary || 'No summary provided'}
            </p>
          </div>
        );

      case 'work-experience':
        return (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide">
              Work Experience
            </h2>
            <div className="space-y-4">
              {section.content.experiences?.map((exp: any, index: number) => (
                <div key={index}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-base font-bold text-gray-900">{exp.position}</h3>
                    <span className="text-sm text-gray-600">
                      {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </span>
                  </div>
                  <p className="text-gray-700 font-semibold mb-1">{exp.company}</p>
                  {exp.location && <p className="text-sm text-gray-600 mb-2">{exp.location}</p>}
                  {exp.description && <p className="text-gray-700 mb-2">{exp.description}</p>}
                  {exp.achievements?.length > 0 && (
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      {exp.achievements.map((achievement: string, achIndex: number) => (
                        achievement && <li key={achIndex}>{achievement}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'education':
        return (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide">
              Education
            </h2>
            <div className="space-y-3">
              {section.content.degrees?.map((degree: any, index: number) => (
                <div key={index}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-base font-bold text-gray-900">
                      {degree.degree} {degree.fieldOfStudy && `in ${degree.fieldOfStudy}`}
                    </h3>
                    <span className="text-sm text-gray-600">
                      {formatDate(degree.startDate)} - {formatDate(degree.endDate)}
                    </span>
                  </div>
                  <p className="text-gray-700 font-semibold">{degree.institution}</p>
                  {degree.location && <p className="text-sm text-gray-600">{degree.location}</p>}
                  {degree.gpa && <p className="text-sm text-gray-600">GPA: {degree.gpa}</p>}
                </div>
              ))}
            </div>
          </div>
        );

      case 'skills':
        return (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide">
              Skills
            </h2>
            <div className="space-y-2">
              {section.content.skillCategories?.map((category: any, index: number) => (
                <div key={index}>
                  <span className="font-semibold text-gray-900">{category.name}:</span>
                  <span className="ml-2 text-gray-700">
                    {category.skills?.join(', ') || 'No skills listed'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'projects':
        return (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide">
              Projects
            </h2>
            <div className="space-y-4">
              {section.content.projects?.map((project: any, index: number) => (
                <div key={index}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-base font-bold text-gray-900">{project.name}</h3>
                    <span className="text-sm text-gray-600">
                      {formatDate(project.startDate)} - {project.current ? 'Present' : formatDate(project.endDate)}
                    </span>
                  </div>
                  {project.description && <p className="text-gray-700 mb-2">{project.description}</p>}
                  
                  {project.technologies?.length > 0 && (
                    <p className="text-sm text-gray-600 mb-2">
                      <span className="font-semibold">Technologies:</span> {project.technologies.join(', ')}
                    </p>
                  )}
                  
                  {project.achievements?.length > 0 && (
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      {project.achievements.map((achievement: string, achIndex: number) => (
                        achievement && <li key={achIndex}>{achievement}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'certifications':
        return (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide">
              Certifications
            </h2>
            <div className="space-y-3">
              {section.content.certifications?.map((cert: any, index: number) => (
                <div key={index}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-base font-bold text-gray-900">{cert.name}</h3>
                    <span className="text-sm text-gray-600">
                      {formatDate(cert.issueDate)} {cert.neverExpires ? '' : `- ${formatDate(cert.expiryDate)}`}
                    </span>
                  </div>
                  <p className="text-gray-700 font-semibold">{cert.issuer}</p>
                  {cert.credentialId && (
                    <p className="text-sm text-gray-600">Credential ID: {cert.credentialId}</p>
                  )}
                  {cert.description && (
                    <p className="text-gray-700 mt-1">{cert.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="p-8 min-h-full font-serif">
      {/* Header */}
      <header className="text-center mb-6 pb-4 border-b border-gray-300">
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        
        <div className="text-sm text-gray-600 space-y-1">
          {personalInfo.email && (
            <div className="flex items-center justify-center space-x-1">
              <Mail className="w-3 h-3" />
              <span>{personalInfo.email}</span>
            </div>
          )}
          <div className="flex justify-center space-x-4">
            {personalInfo.phone && (
              <div className="flex items-center space-x-1">
                <Phone className="w-3 h-3" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center space-x-1">
                <MapPin className="w-3 h-3" />
                <span>{personalInfo.location}</span>
              </div>
            )}
          </div>
          <div className="flex justify-center space-x-4">
            {personalInfo.linkedin && (
              <div className="flex items-center space-x-1">
                <Linkedin className="w-3 h-3" />
                <span>{personalInfo.linkedin}</span>
              </div>
            )}
            {personalInfo.website && (
              <div className="flex items-center space-x-1">
                <Globe className="w-3 h-3" />
                <span>{personalInfo.website}</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Sections */}
      <div>
        {sections.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>Add sections to see your resume preview</p>
          </div>
        ) : (
          sections
            .sort((a, b) => a.order - b.order)
            .map((section) => (
              <div key={section.id}>
                {renderSection(section)}
              </div>
            ))
        )}
      </div>
    </div>
  );
};

export default ClassicTemplate;
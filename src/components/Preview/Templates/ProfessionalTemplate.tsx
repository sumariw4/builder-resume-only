import React from 'react';
import { ResumeData } from '../../../contexts/ResumeContext';
import { Mail, Phone, MapPin, Linkedin, Globe, Calendar } from 'lucide-react';

interface ProfessionalTemplateProps {
  data: ResumeData;
}

const ProfessionalTemplate: React.FC<ProfessionalTemplateProps> = ({ data }) => {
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
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <div className="w-12 h-0.5 bg-blue-900 mr-4"></div>
              <h2 className="text-xl font-bold text-blue-900 uppercase tracking-wider">
                Executive Summary
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-justify">
              {section.content.summary || 'No summary provided'}
            </p>
          </div>
        );

      case 'work-experience':
        return (
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <div className="w-12 h-0.5 bg-blue-900 mr-4"></div>
              <h2 className="text-xl font-bold text-blue-900 uppercase tracking-wider">
                Professional Experience
              </h2>
            </div>
            <div className="space-y-6">
              {section.content.experiences?.map((exp: any, index: number) => (
                <div key={index} className="relative pl-6 border-l-2 border-blue-100">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-900 rounded-full"></div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{exp.position}</h3>
                      <p className="text-blue-900 font-semibold">{exp.company}</p>
                      {exp.location && <p className="text-sm text-gray-600">{exp.location}</p>}
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                      </div>
                    </div>
                  </div>
                  {exp.description && <p className="text-gray-700 mb-3 italic">{exp.description}</p>}
                  {exp.achievements?.length > 0 && (
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement: string, achIndex: number) => (
                        achievement && (
                          <li key={achIndex} className="flex items-start">
                            <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            <span className="text-gray-700">{achievement}</span>
                          </li>
                        )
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
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <div className="w-12 h-0.5 bg-blue-900 mr-4"></div>
              <h2 className="text-xl font-bold text-blue-900 uppercase tracking-wider">
                Education
              </h2>
            </div>
            <div className="space-y-4">
              {section.content.degrees?.map((degree: any, index: number) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        {degree.degree} {degree.fieldOfStudy && `in ${degree.fieldOfStudy}`}
                      </h3>
                      <p className="text-blue-900 font-semibold">{degree.institution}</p>
                      {degree.location && <p className="text-sm text-gray-600">{degree.location}</p>}
                      {degree.gpa && <p className="text-sm text-gray-600 font-medium">GPA: {degree.gpa}</p>}
                    </div>
                    <span className="text-sm text-gray-600">
                      {formatDate(degree.startDate)} - {formatDate(degree.endDate)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'skills':
        return (
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <div className="w-12 h-0.5 bg-blue-900 mr-4"></div>
              <h2 className="text-xl font-bold text-blue-900 uppercase tracking-wider">
                Core Competencies
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {section.content.skillCategories?.map((category: any, index: number) => (
                <div key={index}>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1">
                    {category.name}
                  </h3>
                  <div className="space-y-2">
                    {category.skills?.map((skill: string, skillIndex: number) => (
                      <div key={skillIndex} className="flex items-center">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                        <span className="text-gray-700">{skill}</span>
                      </div>
                    ))}
                  </div>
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
    <div className="p-8 min-h-full bg-white font-serif">
      {/* Header */}
      <header className="mb-8 pb-6 border-b-2 border-blue-900">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-blue-900 mb-2 tracking-wide">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600 mt-4">
            {personalInfo.email && (
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.linkedin && (
              <div className="flex items-center space-x-2">
                <Linkedin className="w-4 h-4" />
                <span>{personalInfo.linkedin}</span>
              </div>
            )}
            {personalInfo.website && (
              <div className="flex items-center space-x-2">
                <Globe className="w-4 h-4" />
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

export default ProfessionalTemplate;
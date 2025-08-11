import React from 'react';
import { ResumeData } from '../../../contexts/ResumeContext';
import { Mail, Phone, MapPin, Linkedin, Globe, Building, Award, TrendingUp } from 'lucide-react';

interface BusinessTemplateProps {
  data: ResumeData;
}

const BusinessTemplate: React.FC<BusinessTemplateProps> = ({ data }) => {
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
            <div className="bg-gray-800 text-white p-1 mb-4">
              <h2 className="text-lg font-bold uppercase tracking-wider text-center">
                Executive Profile
              </h2>
            </div>
            <div className="bg-gray-50 p-6 border-l-4 border-gray-800">
              <p className="text-gray-700 leading-relaxed text-justify">
                {section.content.summary || 'No summary provided'}
              </p>
            </div>
          </div>
        );

      case 'work-experience':
        return (
          <div className="mb-8">
            <div className="bg-gray-800 text-white p-1 mb-4">
              <h2 className="text-lg font-bold uppercase tracking-wider text-center">
                Professional Experience
              </h2>
            </div>
            <div className="space-y-6">
              {section.content.experiences?.map((exp: any, index: number) => (
                <div key={index} className="border border-gray-300">
                  <div className="bg-gray-100 p-4 border-b border-gray-300">
                    <div className="flex justify-between items-start">
                      <div className="flex items-start space-x-3">
                        <Building className="w-5 h-5 text-gray-600 mt-1" />
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">{exp.position}</h3>
                          <p className="text-gray-800 font-semibold">{exp.company}</p>
                          {exp.location && <p className="text-sm text-gray-600">{exp.location}</p>}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="bg-gray-800 text-white px-3 py-1 text-sm">
                          {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    {exp.description && (
                      <p className="text-gray-700 mb-4 font-medium">{exp.description}</p>
                    )}
                    {exp.achievements?.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                          <TrendingUp className="w-4 h-4 mr-2" />
                          Key Achievements:
                        </h4>
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement: string, achIndex: number) => (
                            achievement && (
                              <li key={achIndex} className="flex items-start">
                                <span className="w-2 h-2 bg-gray-800 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                <span className="text-gray-700">{achievement}</span>
                              </li>
                            )
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'education':
        return (
          <div className="mb-8">
            <div className="bg-gray-800 text-white p-1 mb-4">
              <h2 className="text-lg font-bold uppercase tracking-wider text-center">
                Education & Qualifications
              </h2>
            </div>
            <div className="space-y-4">
              {section.content.degrees?.map((degree: any, index: number) => (
                <div key={index} className="border border-gray-300 p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        {degree.degree} {degree.fieldOfStudy && `in ${degree.fieldOfStudy}`}
                      </h3>
                      <p className="text-gray-800 font-semibold">{degree.institution}</p>
                      {degree.location && <p className="text-sm text-gray-600">{degree.location}</p>}
                      {degree.gpa && (
                        <p className="text-sm text-gray-600 font-medium">
                          Academic Performance: {degree.gpa}
                        </p>
                      )}
                    </div>
                    <div className="bg-gray-800 text-white px-3 py-1 text-sm">
                      {formatDate(degree.startDate)} - {formatDate(degree.endDate)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'skills':
        return (
          <div className="mb-8">
            <div className="bg-gray-800 text-white p-1 mb-4">
              <h2 className="text-lg font-bold uppercase tracking-wider text-center">
                Core Competencies
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {section.content.skillCategories?.map((category: any, index: number) => (
                <div key={index} className="border border-gray-300">
                  <div className="bg-gray-100 p-3 border-b border-gray-300">
                    <h3 className="text-lg font-bold text-gray-900">{category.name}</h3>
                  </div>
                  <div className="p-4">
                    <div className="grid grid-cols-1 gap-2">
                      {category.skills?.map((skill: string, skillIndex: number) => (
                        <div key={skillIndex} className="flex items-center">
                          <div className="w-3 h-3 bg-gray-800 mr-3"></div>
                          <span className="text-gray-700 font-medium">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'certifications':
        return (
          <div className="mb-8">
            <div className="bg-gray-800 text-white p-1 mb-4">
              <h2 className="text-lg font-bold uppercase tracking-wider text-center">
                Professional Certifications
              </h2>
            </div>
            <div className="space-y-4">
              {section.content.certifications?.map((cert: any, index: number) => (
                <div key={index} className="border border-gray-300 p-4">
                  <div className="flex items-start space-x-3">
                    <Award className="w-5 h-5 text-gray-600 mt-1" />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">{cert.name}</h3>
                          <p className="text-gray-800 font-semibold">{cert.issuer}</p>
                          {cert.credentialId && (
                            <p className="text-sm text-gray-600">ID: {cert.credentialId}</p>
                          )}
                        </div>
                        <div className="bg-gray-800 text-white px-3 py-1 text-sm">
                          {formatDate(cert.issueDate)} {cert.neverExpires ? '' : `- ${formatDate(cert.expiryDate)}`}
                        </div>
                      </div>
                      {cert.description && (
                        <p className="text-gray-700 mt-2">{cert.description}</p>
                      )}
                    </div>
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
    <div className="p-8 min-h-full bg-white">
      {/* Header */}
      <header className="mb-8">
        <div className="border-4 border-gray-800 p-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2 uppercase tracking-wide">
              {personalInfo.fullName || 'Your Name'}
            </h1>
            <div className="w-24 h-0.5 bg-gray-800 mx-auto mb-4"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
              <div className="space-y-2">
                {personalInfo.email && (
                  <div className="flex items-center justify-center md:justify-start space-x-2">
                    <Mail className="w-4 h-4" />
                    <span>{personalInfo.email}</span>
                  </div>
                )}
                {personalInfo.phone && (
                  <div className="flex items-center justify-center md:justify-start space-x-2">
                    <Phone className="w-4 h-4" />
                    <span>{personalInfo.phone}</span>
                  </div>
                )}
                {personalInfo.location && (
                  <div className="flex items-center justify-center md:justify-start space-x-2">
                    <MapPin className="w-4 h-4" />
                    <span>{personalInfo.location}</span>
                  </div>
                )}
              </div>
              <div className="space-y-2">
                {personalInfo.linkedin && (
                  <div className="flex items-center justify-center md:justify-start space-x-2">
                    <Linkedin className="w-4 h-4" />
                    <span>{personalInfo.linkedin}</span>
                  </div>
                )}
                {personalInfo.website && (
                  <div className="flex items-center justify-center md:justify-start space-x-2">
                    <Globe className="w-4 h-4" />
                    <span>{personalInfo.website}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Sections */}
      <div>
        {sections.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>Add sections to see your business resume preview</p>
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

export default BusinessTemplate;
import React from 'react';
import { ResumeData } from '../../../contexts/ResumeContext';
import { Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react';

interface ModernTemplateProps {
  data: ResumeData;
}

const ModernTemplate: React.FC<ModernTemplateProps> = ({ data }) => {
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
            <h2 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-blue-600 pb-1">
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
            <h2 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-blue-600 pb-1">
              Work Experience
            </h2>
            <div className="space-y-4">
              {section.content.experiences?.map((exp: any, index: number) => (
                <div key={index} className="border-l-4 border-blue-200 pl-4">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-semibold text-gray-900">{exp.position}</h3>
                    <span className="text-sm text-gray-600">
                      {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </span>
                  </div>
                  <p className="text-gray-700 font-medium mb-1">{exp.company}</p>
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
            <h2 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-blue-600 pb-1">
              Education
            </h2>
            <div className="space-y-3">
              {section.content.degrees?.map((degree: any, index: number) => (
                <div key={index}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {degree.degree} {degree.fieldOfStudy && `in ${degree.fieldOfStudy}`}
                    </h3>
                    <span className="text-sm text-gray-600">
                      {formatDate(degree.startDate)} - {formatDate(degree.endDate)}
                    </span>
                  </div>
                  <p className="text-gray-700 font-medium">{degree.institution}</p>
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
            <h2 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-blue-600 pb-1">
              Skills
            </h2>
            <div className="space-y-3">
              {section.content.skillCategories?.map((category: any, index: number) => (
                <div key={index}>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.name}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills?.map((skill: string, skillIndex: number) => (
                      <span
                        key={skillIndex}
                        className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'projects':
        return (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-blue-600 pb-1">
              Projects
            </h2>
            <div className="space-y-4">
              {section.content.projects?.map((project: any, index: number) => (
                <div key={index} className="border-l-4 border-green-200 pl-4">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                    <span className="text-sm text-gray-600">
                      {formatDate(project.startDate)} - {project.current ? 'Present' : formatDate(project.endDate)}
                    </span>
                  </div>
                  {project.description && <p className="text-gray-700 mb-2">{project.description}</p>}
                  
                  {project.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-2">
                      {project.technologies.map((tech: string, techIndex: number) => (
                        <span
                          key={techIndex}
                          className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  {project.achievements?.length > 0 && (
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      {project.achievements.map((achievement: string, achIndex: number) => (
                        achievement && <li key={achIndex}>{achievement}</li>
                      ))}
                    </ul>
                  )}
                  
                  <div className="flex space-x-4 mt-2 text-sm">
                    {project.url && (
                      <a href={project.url} className="text-blue-600 hover:text-blue-800">
                        🔗 Live Demo
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} className="text-blue-600 hover:text-blue-800">
                        📁 GitHub
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'certifications':
        return (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3 border-b-2 border-blue-600 pb-1">
              Certifications
            </h2>
            <div className="space-y-3">
              {section.content.certifications?.map((cert: any, index: number) => (
                <div key={index}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-semibold text-gray-900">{cert.name}</h3>
                    <span className="text-sm text-gray-600">
                      {formatDate(cert.issueDate)} {cert.neverExpires ? '' : `- ${formatDate(cert.expiryDate)}`}
                    </span>
                  </div>
                  <p className="text-gray-700 font-medium">{cert.issuer}</p>
                  {cert.credentialId && (
                    <p className="text-sm text-gray-600">Credential ID: {cert.credentialId}</p>
                  )}
                  {cert.description && (
                    <p className="text-gray-700 mt-1">{cert.description}</p>
                  )}
                  {cert.credentialUrl && (
                    <a href={cert.credentialUrl} className="text-blue-600 hover:text-blue-800 text-sm">
                      🔗 View Credential
                    </a>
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
    <div className="p-8 min-h-full">
      {/* Header */}
      <header className="text-center mb-6 pb-6 border-b-2 border-gray-200">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        
        <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
          {personalInfo.email && (
            <div className="flex items-center space-x-1">
              <Mail className="w-4 h-4" />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center space-x-1">
              <Phone className="w-4 h-4" />
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>{personalInfo.location}</span>
            </div>
          )}
          {personalInfo.linkedin && (
            <div className="flex items-center space-x-1">
              <Linkedin className="w-4 h-4" />
              <span>{personalInfo.linkedin}</span>
            </div>
          )}
          {personalInfo.website && (
            <div className="flex items-center space-x-1">
              <Globe className="w-4 h-4" />
              <span>{personalInfo.website}</span>
            </div>
          )}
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

export default ModernTemplate;
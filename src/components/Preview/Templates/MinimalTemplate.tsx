import React from 'react';
import { ResumeData } from '../../../contexts/ResumeContext';

interface MinimalTemplateProps {
  data: ResumeData;
}

const MinimalTemplate: React.FC<MinimalTemplateProps> = ({ data }) => {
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
          <div className="mb-12">
            <h2 className="text-sm font-medium text-gray-900 mb-4 uppercase tracking-widest">
              Summary
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {section.content.summary || 'No summary provided'}
            </p>
          </div>
        );

      case 'work-experience':
        return (
          <div className="mb-12">
            <h2 className="text-sm font-medium text-gray-900 mb-6 uppercase tracking-widest">
              Experience
            </h2>
            <div className="space-y-8">
              {section.content.experiences?.map((exp: any, index: number) => (
                <div key={index}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-lg font-medium text-gray-900">{exp.position}</h3>
                    <span className="text-sm text-gray-500">
                      {formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-1">{exp.company}</p>
                  {exp.location && <p className="text-sm text-gray-500 mb-3">{exp.location}</p>}
                  {exp.description && <p className="text-gray-700 mb-3">{exp.description}</p>}
                  {exp.achievements?.length > 0 && (
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement: string, achIndex: number) => (
                        achievement && (
                          <li key={achIndex} className="text-gray-700 text-sm">
                            — {achievement}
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
          <div className="mb-12">
            <h2 className="text-sm font-medium text-gray-900 mb-6 uppercase tracking-widest">
              Education
            </h2>
            <div className="space-y-4">
              {section.content.degrees?.map((degree: any, index: number) => (
                <div key={index}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-lg font-medium text-gray-900">
                      {degree.degree} {degree.fieldOfStudy && `in ${degree.fieldOfStudy}`}
                    </h3>
                    <span className="text-sm text-gray-500">
                      {formatDate(degree.startDate)} — {formatDate(degree.endDate)}
                    </span>
                  </div>
                  <p className="text-gray-700">{degree.institution}</p>
                  {degree.location && <p className="text-sm text-gray-500">{degree.location}</p>}
                  {degree.gpa && <p className="text-sm text-gray-500">GPA: {degree.gpa}</p>}
                </div>
              ))}
            </div>
          </div>
        );

      case 'skills':
        return (
          <div className="mb-12">
            <h2 className="text-sm font-medium text-gray-900 mb-6 uppercase tracking-widest">
              Skills
            </h2>
            <div className="space-y-4">
              {section.content.skillCategories?.map((category: any, index: number) => (
                <div key={index}>
                  <h3 className="text-base font-medium text-gray-900 mb-2">{category.name}</h3>
                  <p className="text-gray-700">
                    {category.skills?.join(' • ') || 'No skills listed'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'projects':
        return (
          <div className="mb-12">
            <h2 className="text-sm font-medium text-gray-900 mb-6 uppercase tracking-widest">
              Projects
            </h2>
            <div className="space-y-6">
              {section.content.projects?.map((project: any, index: number) => (
                <div key={index}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-lg font-medium text-gray-900">{project.name}</h3>
                    <span className="text-sm text-gray-500">
                      {formatDate(project.startDate)} — {project.current ? 'Present' : formatDate(project.endDate)}
                    </span>
                  </div>
                  {project.description && <p className="text-gray-700 mb-2">{project.description}</p>}
                  {project.technologies?.length > 0 && (
                    <p className="text-sm text-gray-500 mb-2">
                      {project.technologies.join(' • ')}
                    </p>
                  )}
                  {project.achievements?.length > 0 && (
                    <ul className="space-y-1">
                      {project.achievements.map((achievement: string, achIndex: number) => (
                        achievement && (
                          <li key={achIndex} className="text-gray-700 text-sm">
                            — {achievement}
                          </li>
                        )
                      ))}
                    </ul>
                  )}
                  <div className="flex space-x-4 mt-2 text-sm text-gray-500">
                    {project.url && (
                      <a href={project.url} className="hover:text-gray-700">
                        View Project
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} className="hover:text-gray-700">
                        Source Code
                      </a>
                    )}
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
    <div className="p-12 min-h-full bg-white font-light">
      {/* Header */}
      <header className="mb-12">
        <h1 className="text-4xl font-light text-gray-900 mb-2">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        
        <div className="text-sm text-gray-600 space-y-1">
          <div className="flex flex-wrap gap-4">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.location && <span>{personalInfo.location}</span>}
          </div>
          <div className="flex flex-wrap gap-4">
            {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
            {personalInfo.website && <span>{personalInfo.website}</span>}
          </div>
        </div>
      </header>

      {/* Sections */}
      <div>
        {sections.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>Add sections to see your minimal resume preview</p>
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

export default MinimalTemplate;
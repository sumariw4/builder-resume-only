import React from 'react';
import { ResumeData } from '../../../contexts/ResumeContext';
import { Mail, Phone, MapPin, Linkedin, Globe, Star, Zap, Heart } from 'lucide-react';

interface CreativeTemplateProps {
  data: ResumeData;
}

const CreativeTemplate: React.FC<CreativeTemplateProps> = ({ data }) => {
  const { personalInfo, sections } = data;

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

  const colors = ['bg-purple-500', 'bg-pink-500', 'bg-indigo-500', 'bg-teal-500', 'bg-orange-500'];
  const getRandomColor = (index: number) => colors[index % colors.length];

  const renderSection = (section: any, index: number) => {
    const sectionColor = getRandomColor(index);
    
    switch (section.type) {
      case 'professional-summary':
        return (
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <Heart className="w-6 h-6 text-pink-500 mr-3" />
              <h2 className="text-2xl font-bold text-gray-800">
                About Me
              </h2>
            </div>
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-2xl border-l-4 border-pink-500">
              <p className="text-gray-700 leading-relaxed text-lg">
                {section.content.summary || 'No summary provided'}
              </p>
            </div>
          </div>
        );

      case 'work-experience':
        return (
          <div className="mb-8">
            <div className="flex items-center mb-6">
              <Zap className="w-6 h-6 text-orange-500 mr-3" />
              <h2 className="text-2xl font-bold text-gray-800">
                My Journey
              </h2>
            </div>
            <div className="space-y-6">
              {section.content.experiences?.map((exp: any, expIndex: number) => {
                const cardColor = getRandomColor(expIndex);
                return (
                  <div key={expIndex} className="relative">
                    <div className={`absolute -left-4 top-6 w-8 h-8 ${cardColor} rounded-full flex items-center justify-center`}>
                      <Star className="w-4 h-4 text-white" />
                    </div>
                    <div className="ml-8 bg-white rounded-2xl shadow-lg p-6 border-l-4 border-gray-200 hover:shadow-xl transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{exp.position}</h3>
                          <p className={`text-lg font-semibold ${cardColor.replace('bg-', 'text-')}`}>
                            {exp.company}
                          </p>
                          {exp.location && <p className="text-sm text-gray-600">{exp.location}</p>}
                        </div>
                        <div className="text-right">
                          <span className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700">
                            {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                          </span>
                        </div>
                      </div>
                      {exp.description && (
                        <p className="text-gray-700 mb-4 italic bg-gray-50 p-3 rounded-lg">
                          {exp.description}
                        </p>
                      )}
                      {exp.achievements?.length > 0 && (
                        <div className="space-y-2">
                          {exp.achievements.map((achievement: string, achIndex: number) => (
                            achievement && (
                              <div key={achIndex} className="flex items-start">
                                <div className={`w-3 h-3 ${cardColor} rounded-full mt-1.5 mr-3 flex-shrink-0`}></div>
                                <span className="text-gray-700">{achievement}</span>
                              </div>
                            )
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'skills':
        return (
          <div className="mb-8">
            <div className="flex items-center mb-6">
              <Star className="w-6 h-6 text-yellow-500 mr-3" />
              <h2 className="text-2xl font-bold text-gray-800">
                Super Powers
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {section.content.skillCategories?.map((category: any, catIndex: number) => {
                const categoryColor = getRandomColor(catIndex);
                return (
                  <div key={catIndex} className="bg-white rounded-2xl shadow-lg p-6">
                    <h3 className={`text-xl font-bold mb-4 ${categoryColor.replace('bg-', 'text-')}`}>
                      {category.name}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {category.skills?.map((skill: string, skillIndex: number) => (
                        <span
                          key={skillIndex}
                          className={`${categoryColor} text-white px-4 py-2 rounded-full text-sm font-medium hover:scale-105 transition-transform cursor-default`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'projects':
        return (
          <div className="mb-8">
            <div className="flex items-center mb-6">
              <Zap className="w-6 h-6 text-green-500 mr-3" />
              <h2 className="text-2xl font-bold text-gray-800">
                Cool Projects
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {section.content.projects?.map((project: any, projIndex: number) => {
                const projectColor = getRandomColor(projIndex);
                return (
                  <div key={projIndex} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-900">{project.name}</h3>
                      <span className="text-sm text-gray-600">
                        {formatDate(project.startDate)} - {project.current ? 'Now' : formatDate(project.endDate)}
                      </span>
                    </div>
                    {project.description && (
                      <p className="text-gray-700 mb-4">{project.description}</p>
                    )}
                    {project.technologies?.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-4">
                        {project.technologies.map((tech: string, techIndex: number) => (
                          <span
                            key={techIndex}
                            className={`${projectColor} text-white px-2 py-1 rounded-full text-xs`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="flex space-x-3 text-sm">
                      {project.url && (
                        <a href={project.url} className="text-blue-600 hover:text-blue-800 font-medium">
                          🚀 Live Demo
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} className="text-purple-600 hover:text-purple-800 font-medium">
                          💻 Code
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-full bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 text-white p-8 rounded-b-3xl mb-8">
        <div className="text-center">
          <div className="w-24 h-24 bg-white rounded-full mx-auto mb-4 flex items-center justify-center">
            <span className="text-4xl">👋</span>
          </div>
          <h1 className="text-4xl font-bold mb-2">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <p className="text-xl opacity-90 mb-4">Creative Professional</p>
          
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            {personalInfo.email && (
              <div className="flex items-center space-x-2 bg-white bg-opacity-20 px-3 py-1 rounded-full">
                <Mail className="w-4 h-4" />
                <span>{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center space-x-2 bg-white bg-opacity-20 px-3 py-1 rounded-full">
                <Phone className="w-4 h-4" />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center space-x-2 bg-white bg-opacity-20 px-3 py-1 rounded-full">
                <MapPin className="w-4 h-4" />
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.linkedin && (
              <div className="flex items-center space-x-2 bg-white bg-opacity-20 px-3 py-1 rounded-full">
                <Linkedin className="w-4 h-4" />
                <span>{personalInfo.linkedin}</span>
              </div>
            )}
            {personalInfo.website && (
              <div className="flex items-center space-x-2 bg-white bg-opacity-20 px-3 py-1 rounded-full">
                <Globe className="w-4 h-4" />
                <span>{personalInfo.website}</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Sections */}
      <div className="px-8 pb-8">
        {sections.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>Add sections to see your creative resume preview</p>
          </div>
        ) : (
          sections
            .sort((a, b) => a.order - b.order)
            .map((section, index) => (
              <div key={section.id}>
                {renderSection(section, index)}
              </div>
            ))
        )}
      </div>
    </div>
  );
};

export default CreativeTemplate;
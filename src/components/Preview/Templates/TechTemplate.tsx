import React from 'react';
import { ResumeData } from '../../../contexts/ResumeContext';
import { Mail, Phone, MapPin, Linkedin, Globe, Code, Terminal, Cpu, Database } from 'lucide-react';

interface TechTemplateProps {
  data: ResumeData;
}

const TechTemplate: React.FC<TechTemplateProps> = ({ data }) => {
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
              <Terminal className="w-5 h-5 text-green-500 mr-3" />
              <h2 className="text-xl font-mono font-bold text-gray-900">
                $ cat about_me.txt
              </h2>
            </div>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
              <div className="flex items-center mb-2">
                <span className="text-blue-400">user@resume:~$</span>
                <span className="ml-2 text-yellow-400">echo</span>
                <span className="ml-2 text-white">"Professional Summary"</span>
              </div>
              <p className="text-green-300 leading-relaxed pl-4">
                {section.content.summary || 'No summary provided'}
              </p>
            </div>
          </div>
        );

      case 'work-experience':
        return (
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <Code className="w-5 h-5 text-blue-500 mr-3" />
              <h2 className="text-xl font-mono font-bold text-gray-900">
                $ git log --experience
              </h2>
            </div>
            <div className="space-y-6">
              {section.content.experiences?.map((exp: any, index: number) => (
                <div key={index} className="border-l-4 border-blue-500 pl-6 relative">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-500 rounded-full"></div>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-lg font-mono font-bold text-gray-900">
                          {exp.position}
                        </h3>
                        <p className="text-blue-600 font-semibold">{exp.company}</p>
                        {exp.location && <p className="text-sm text-gray-600">{exp.location}</p>}
                      </div>
                      <div className="bg-gray-800 text-green-400 px-3 py-1 rounded font-mono text-sm">
                        {formatDate(exp.startDate)} - {exp.current ? 'HEAD' : formatDate(exp.endDate)}
                      </div>
                    </div>
                    {exp.description && (
                      <div className="bg-gray-100 p-3 rounded mb-3 font-mono text-sm">
                        <span className="text-gray-600">// </span>
                        <span className="text-gray-700">{exp.description}</span>
                      </div>
                    )}
                    {exp.achievements?.length > 0 && (
                      <div>
                        <h4 className="font-mono font-semibold text-gray-900 mb-2">
                          <span className="text-purple-600">function</span> achievements() {'{'}
                        </h4>
                        <ul className="space-y-1 ml-4">
                          {exp.achievements.map((achievement: string, achIndex: number) => (
                            achievement && (
                              <li key={achIndex} className="font-mono text-sm">
                                <span className="text-blue-600">return</span>{' '}
                                <span className="text-gray-700">"{achievement}";</span>
                              </li>
                            )
                          ))}
                        </ul>
                        <p className="font-mono text-gray-900 mt-2">{'}'}</p>
                      </div>
                    )}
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
              <Cpu className="w-5 h-5 text-purple-500 mr-3" />
              <h2 className="text-xl font-mono font-bold text-gray-900">
                $ npm list --skills
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {section.content.skillCategories?.map((category: any, index: number) => (
                <div key={index} className="bg-gray-900 text-white p-4 rounded-lg">
                  <h3 className="text-lg font-mono font-bold text-yellow-400 mb-3">
                    {category.name.toLowerCase().replace(/\s+/g, '_')}/
                  </h3>
                  <div className="space-y-2">
                    {category.skills?.map((skill: string, skillIndex: number) => (
                      <div key={skillIndex} className="flex items-center font-mono text-sm">
                        <span className="text-green-400 mr-2">├──</span>
                        <span className="text-blue-300">{skill}</span>
                        <span className="text-gray-500 ml-auto">✓</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'projects':
        return (
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <Database className="w-5 h-5 text-orange-500 mr-3" />
              <h2 className="text-xl font-mono font-bold text-gray-900">
                $ ls -la ./projects/
              </h2>
            </div>
            <div className="space-y-6">
              {section.content.projects?.map((project: any, index: number) => (
                <div key={index} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-mono font-bold text-gray-900">
                      {project.name.toLowerCase().replace(/\s+/g, '-')}
                    </h3>
                    <span className="bg-gray-800 text-green-400 px-2 py-1 rounded font-mono text-xs">
                      {formatDate(project.startDate)} - {project.current ? 'active' : formatDate(project.endDate)}
                    </span>
                  </div>
                  
                  {project.description && (
                    <div className="bg-white p-3 rounded border-l-4 border-blue-500 mb-3">
                      <p className="text-gray-700 font-mono text-sm">
                        <span className="text-gray-500">/* </span>
                        {project.description}
                        <span className="text-gray-500"> */</span>
                      </p>
                    </div>
                  )}
                  
                  {project.technologies?.length > 0 && (
                    <div className="mb-3">
                      <h4 className="font-mono text-sm text-gray-600 mb-2">dependencies:</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech: string, techIndex: number) => (
                          <span
                            key={techIndex}
                            className="bg-blue-100 text-blue-800 px-2 py-1 rounded font-mono text-xs"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {project.achievements?.length > 0 && (
                    <div className="mb-3">
                      <h4 className="font-mono text-sm text-gray-600 mb-2">features:</h4>
                      <ul className="space-y-1">
                        {project.achievements.map((achievement: string, achIndex: number) => (
                          achievement && (
                            <li key={achIndex} className="font-mono text-sm text-gray-700">
                              <span className="text-green-600">✓</span> {achievement}
                            </li>
                          )
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  <div className="flex space-x-4 text-sm font-mono">
                    {project.url && (
                      <a href={project.url} className="text-blue-600 hover:text-blue-800">
                        🌐 demo
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} className="text-purple-600 hover:text-purple-800">
                        📁 repo
                      </a>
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
            <div className="flex items-center mb-4">
              <Terminal className="w-5 h-5 text-green-500 mr-3" />
              <h2 className="text-xl font-mono font-bold text-gray-900">
                $ cat education.log
              </h2>
            </div>
            <div className="space-y-4">
              {section.content.degrees?.map((degree: any, index: number) => (
                <div key={index} className="bg-gray-900 text-white p-4 rounded-lg font-mono">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-yellow-400">
                        {degree.degree} {degree.fieldOfStudy && `in ${degree.fieldOfStudy}`}
                      </h3>
                      <p className="text-blue-300">{degree.institution}</p>
                      {degree.location && <p className="text-sm text-gray-400">{degree.location}</p>}
                      {degree.gpa && <p className="text-sm text-green-400">GPA: {degree.gpa}</p>}
                    </div>
                    <span className="text-green-400 text-sm">
                      {formatDate(degree.startDate)} - {formatDate(degree.endDate)}
                    </span>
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
    <div className="p-8 min-h-full bg-gray-100 font-sans">
      {/* Header */}
      <header className="bg-gray-900 text-white p-6 rounded-lg mb-8">
        <div className="font-mono">
          <div className="text-green-400 text-sm mb-2">
            user@portfolio:~$ whoami
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <div className="text-blue-300 mb-4">Software Developer & Tech Enthusiast</div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-1">
              {personalInfo.email && (
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-yellow-400" />
                  <span className="text-gray-300">{personalInfo.email}</span>
                </div>
              )}
              {personalInfo.phone && (
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-yellow-400" />
                  <span className="text-gray-300">{personalInfo.phone}</span>
                </div>
              )}
              {personalInfo.location && (
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-yellow-400" />
                  <span className="text-gray-300">{personalInfo.location}</span>
                </div>
              )}
            </div>
            <div className="space-y-1">
              {personalInfo.linkedin && (
                <div className="flex items-center space-x-2">
                  <Linkedin className="w-4 h-4 text-yellow-400" />
                  <span className="text-gray-300">{personalInfo.linkedin}</span>
                </div>
              )}
              {personalInfo.website && (
                <div className="flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-yellow-400" />
                  <span className="text-gray-300">{personalInfo.website}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Sections */}
      <div>
        {sections.length === 0 ? (
          <div className="text-center py-12 text-gray-500 font-mono">
            <p>$ echo "Add sections to see your tech resume preview"</p>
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

export default TechTemplate;
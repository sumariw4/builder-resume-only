import React, { useState } from 'react';
import { Plus, Trash2, ExternalLink } from 'lucide-react';
import { ResumeSection, useResume } from '../../../contexts/ResumeContext';

interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  startDate: string;
  endDate: string;
  current: boolean;
  url: string;
  github: string;
  achievements: string[];
}

interface ProjectsEditorProps {
  section: ResumeSection;
}

const ProjectsEditor: React.FC<ProjectsEditorProps> = ({ section }) => {
  const { updateSection } = useResume();
  const [projects, setProjects] = useState<Project[]>(
    section.content.projects || []
  );
  const [newTech, setNewTech] = useState<{ [key: string]: string }>({});

  const addProject = () => {
    const newProject: Project = {
      id: `proj-${Date.now()}`,
      name: '',
      description: '',
      technologies: [],
      startDate: '',
      endDate: '',
      current: false,
      url: '',
      github: '',
      achievements: [''],
    };
    
    const updatedProjects = [...projects, newProject];
    setProjects(updatedProjects);
    updateSection(section.id, {
      content: { ...section.content, projects: updatedProjects }
    });
  };

  const removeProject = (id: string) => {
    const updatedProjects = projects.filter(proj => proj.id !== id);
    setProjects(updatedProjects);
    updateSection(section.id, {
      content: { ...section.content, projects: updatedProjects }
    });
  };

  const updateProject = (id: string, field: string, value: any) => {
    const updatedProjects = projects.map(proj =>
      proj.id === id ? { ...proj, [field]: value } : proj
    );
    setProjects(updatedProjects);
    updateSection(section.id, {
      content: { ...section.content, projects: updatedProjects }
    });
  };

  const addTechnology = (projectId: string) => {
    const techText = newTech[projectId]?.trim();
    if (!techText) return;

    const updatedProjects = projects.map(proj =>
      proj.id === projectId 
        ? { ...proj, technologies: [...proj.technologies, techText] }
        : proj
    );
    
    setProjects(updatedProjects);
    setNewTech({ ...newTech, [projectId]: '' });
    updateSection(section.id, {
      content: { ...section.content, projects: updatedProjects }
    });
  };

  const removeTechnology = (projectId: string, techIndex: number) => {
    const updatedProjects = projects.map(proj =>
      proj.id === projectId 
        ? { ...proj, technologies: proj.technologies.filter((_, i) => i !== techIndex) }
        : proj
    );
    
    setProjects(updatedProjects);
    updateSection(section.id, {
      content: { ...section.content, projects: updatedProjects }
    });
  };

  const addAchievement = (projectId: string) => {
    const updatedProjects = projects.map(proj =>
      proj.id === projectId 
        ? { ...proj, achievements: [...proj.achievements, ''] }
        : proj
    );
    setProjects(updatedProjects);
    updateSection(section.id, {
      content: { ...section.content, projects: updatedProjects }
    });
  };

  const updateAchievement = (projectId: string, index: number, value: string) => {
    const updatedProjects = projects.map(proj =>
      proj.id === projectId 
        ? { 
            ...proj, 
            achievements: proj.achievements.map((ach, i) => i === index ? value : ach)
          }
        : proj
    );
    setProjects(updatedProjects);
    updateSection(section.id, {
      content: { ...section.content, projects: updatedProjects }
    });
  };

  const removeAchievement = (projectId: string, index: number) => {
    const updatedProjects = projects.map(proj =>
      proj.id === projectId 
        ? { 
            ...proj, 
            achievements: proj.achievements.filter((_, i) => i !== index)
          }
        : proj
    );
    setProjects(updatedProjects);
    updateSection(section.id, {
      content: { ...section.content, projects: updatedProjects }
    });
  };

  return (
    <div className="p-4 space-y-6">
      {projects.map((project) => (
        <div key={project.id} className="border border-slate-200 rounded-lg p-4 space-y-4">
          <div className="flex justify-between items-start">
            <h4 className="font-medium text-slate-900">Project</h4>
            <button
              onClick={() => removeProject(project.id)}
              className="p-1 text-slate-400 hover:text-red-600 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Project Name *
              </label>
              <input
                type="text"
                value={project.name}
                onChange={(e) => updateProject(project.id, 'name', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="E-commerce Platform"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Start Date
              </label>
              <input
                type="month"
                value={project.startDate}
                onChange={(e) => updateProject(project.id, 'startDate', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                End Date
              </label>
              <div className="space-y-2">
                <input
                  type="month"
                  value={project.endDate}
                  onChange={(e) => updateProject(project.id, 'endDate', e.target.value)}
                  disabled={project.current}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
                />
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={project.current}
                    onChange={(e) => updateProject(project.id, 'current', e.target.checked)}
                    className="rounded border-slate-300"
                  />
                  <span className="text-sm text-slate-700">Ongoing project</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Project URL
              </label>
              <div className="relative">
                <input
                  type="url"
                  value={project.url}
                  onChange={(e) => updateProject(project.id, 'url', e.target.value)}
                  className="w-full px-3 py-2 pr-8 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="https://project-demo.com"
                />
                {project.url && (
                  <ExternalLink className="absolute right-2 top-2.5 w-4 h-4 text-slate-400" />
                )}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                GitHub Repository
              </label>
              <input
                type="url"
                value={project.github}
                onChange={(e) => updateProject(project.id, 'github', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://github.com/username/project"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Project Description
            </label>
            <textarea
              value={project.description}
              onChange={(e) => updateProject(project.id, 'description', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Brief description of the project, its purpose, and your role..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Technologies Used
            </label>
            
            <div className="flex flex-wrap gap-2 mb-3">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="inline-flex items-center space-x-1 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm"
                >
                  <span>{tech}</span>
                  <button
                    onClick={() => removeTechnology(project.id, index)}
                    className="text-green-600 hover:text-green-800"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={newTech[project.id] || ''}
                onChange={(e) => setNewTech({ ...newTech, [project.id]: e.target.value })}
                onKeyPress={(e) => e.key === 'Enter' && addTechnology(project.id)}
                className="flex-1 px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="React, Node.js, MongoDB..."
              />
              <button
                onClick={() => addTechnology(project.id)}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                Add
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-slate-700">
                Key Achievements
              </label>
              <button
                onClick={() => addAchievement(project.id)}
                className="flex items-center space-x-1 text-sm text-blue-600 hover:text-blue-700"
              >
                <Plus className="w-3 h-3" />
                <span>Add Achievement</span>
              </button>
            </div>
            
            <div className="space-y-2">
              {project.achievements.map((achievement, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={achievement}
                    onChange={(e) => updateAchievement(project.id, index, e.target.value)}
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="• Improved performance by 40%..."
                  />
                  {project.achievements.length > 1 && (
                    <button
                      onClick={() => removeAchievement(project.id, index)}
                      className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={addProject}
        className="w-full flex items-center justify-center space-x-2 py-3 border-2 border-dashed border-slate-300 rounded-lg text-slate-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
      >
        <Plus className="w-4 h-4" />
        <span>Add Project</span>
      </button>
    </div>
  );
};

export default ProjectsEditor;
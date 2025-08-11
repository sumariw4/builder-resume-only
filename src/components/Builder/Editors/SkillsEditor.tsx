import React, { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { ResumeSection, useResume } from '../../../contexts/ResumeContext';

interface SkillCategory {
  id: string;
  name: string;
  skills: string[];
}

interface SkillsEditorProps {
  section: ResumeSection;
}

const SkillsEditor: React.FC<SkillsEditorProps> = ({ section }) => {
  const { updateSection } = useResume();
  const [skillCategories, setSkillCategories] = useState<SkillCategory[]>(
    section.content.skillCategories || []
  );
  const [newSkill, setNewSkill] = useState<{ [key: string]: string }>({});

  const addCategory = () => {
    const newCategory: SkillCategory = {
      id: `cat-${Date.now()}`,
      name: '',
      skills: [],
    };
    
    const updatedCategories = [...skillCategories, newCategory];
    setSkillCategories(updatedCategories);
    updateSection(section.id, {
      content: { ...section.content, skillCategories: updatedCategories }
    });
  };

  const removeCategory = (id: string) => {
    const updatedCategories = skillCategories.filter(cat => cat.id !== id);
    setSkillCategories(updatedCategories);
    updateSection(section.id, {
      content: { ...section.content, skillCategories: updatedCategories }
    });
  };

  const updateCategory = (id: string, field: string, value: any) => {
    const updatedCategories = skillCategories.map(cat =>
      cat.id === id ? { ...cat, [field]: value } : cat
    );
    setSkillCategories(updatedCategories);
    updateSection(section.id, {
      content: { ...section.content, skillCategories: updatedCategories }
    });
  };

  const addSkill = (categoryId: string) => {
    const skillText = newSkill[categoryId]?.trim();
    if (!skillText) return;

    const updatedCategories = skillCategories.map(cat =>
      cat.id === categoryId 
        ? { ...cat, skills: [...cat.skills, skillText] }
        : cat
    );
    
    setSkillCategories(updatedCategories);
    setNewSkill({ ...newSkill, [categoryId]: '' });
    updateSection(section.id, {
      content: { ...section.content, skillCategories: updatedCategories }
    });
  };

  const removeSkill = (categoryId: string, skillIndex: number) => {
    const updatedCategories = skillCategories.map(cat =>
      cat.id === categoryId 
        ? { ...cat, skills: cat.skills.filter((_, i) => i !== skillIndex) }
        : cat
    );
    
    setSkillCategories(updatedCategories);
    updateSection(section.id, {
      content: { ...section.content, skillCategories: updatedCategories }
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent, categoryId: string) => {
    if (e.key === 'Enter') {
      addSkill(categoryId);
    }
  };

  return (
    <div className="p-4 space-y-6">
      {skillCategories.map((category) => (
        <div key={category.id} className="border border-slate-200 rounded-lg p-4 space-y-4">
          <div className="flex justify-between items-start">
            <div className="flex-1 mr-4">
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Category Name
              </label>
              <input
                type="text"
                value={category.name}
                onChange={(e) => updateCategory(category.id, 'name', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Programming Languages"
              />
            </div>
            <button
              onClick={() => removeCategory(category.id)}
              className="p-1 text-slate-400 hover:text-red-600 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Skills
            </label>
            
            <div className="flex flex-wrap gap-2 mb-3">
              {category.skills.map((skill, index) => (
                <span
                  key={index}
                  className="inline-flex items-center space-x-1 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                >
                  <span>{skill}</span>
                  <button
                    onClick={() => removeSkill(category.id, index)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={newSkill[category.id] || ''}
                onChange={(e) => setNewSkill({ ...newSkill, [category.id]: e.target.value })}
                onKeyPress={(e) => handleKeyPress(e, category.id)}
                className="flex-1 px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Type a skill and press Enter"
              />
              <button
                onClick={() => addSkill(category.id)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={addCategory}
        className="w-full flex items-center justify-center space-x-2 py-3 border-2 border-dashed border-slate-300 rounded-lg text-slate-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
      >
        <Plus className="w-4 h-4" />
        <span>Add Skill Category</span>
      </button>
    </div>
  );
};

export default SkillsEditor;
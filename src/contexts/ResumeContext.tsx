import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface ResumeSection {
  id: string;
  type: string;
  title: string;
  content: any;
  order: number;
}

export interface ResumeData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    website: string;
  };
  sections: ResumeSection[];
  template: string;
  atsScore: number;
  qualityScore: number;
}

interface ResumeContextType {
  resumeData: ResumeData;
  updatePersonalInfo: (info: Partial<ResumeData['personalInfo']>) => void;
  addSection: (section: Omit<ResumeSection, 'id' | 'order'>) => void;
  updateSection: (id: string, updates: Partial<ResumeSection>) => void;
  removeSection: (id: string) => void;
  reorderSections: (fromIndex: number, toIndex: number) => void;
  updateScores: (atsScore: number, qualityScore: number) => void;
  setTemplate: (template: string) => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const useResume = () => {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
};

interface ResumeProviderProps {
  children: ReactNode;
}

export const ResumeProvider: React.FC<ResumeProviderProps> = ({ children }) => {
  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      website: '',
    },
    sections: [],
    template: 'modern',
    atsScore: 45,
    qualityScore: 35,
  });

  // Calculate scores based on resume content
  const calculateScores = (data: ResumeData) => {
    let atsScore = 0;
    let qualityScore = 0;

    // ATS Score calculation
    if (data.personalInfo.fullName && data.personalInfo.email) atsScore += 15;
    if (data.personalInfo.phone) atsScore += 10;
    if (data.sections.length >= 3) atsScore += 20;
    if (data.sections.some(s => s.type === 'work-experience' && s.content.experiences?.length > 0)) atsScore += 25;
    if (data.sections.some(s => s.type === 'education' && s.content.degrees?.length > 0)) atsScore += 15;
    if (data.sections.some(s => s.type === 'skills' && s.content.skillCategories?.length > 0)) atsScore += 15;

    // Quality Score calculation
    if (data.personalInfo.fullName && data.personalInfo.email && data.personalInfo.phone && data.personalInfo.location) qualityScore += 20;
    if (data.personalInfo.linkedin || data.personalInfo.website) qualityScore += 10;
    if (data.sections.length >= 4) qualityScore += 20;
    if (data.sections.some(s => s.type === 'professional-summary' && s.content.summary?.length > 50)) qualityScore += 15;
    
    const workExp = data.sections.find(s => s.type === 'work-experience');
    if (workExp?.content.experiences?.some((exp: any) => exp.achievements?.length > 0)) qualityScore += 20;
    
    if (data.sections.filter(s => {
      switch(s.type) {
        case 'work-experience': return s.content.experiences?.length > 0;
        case 'education': return s.content.degrees?.length > 0;
        case 'skills': return s.content.skillCategories?.length > 0;
        case 'professional-summary': return s.content.summary?.length > 20;
        default: return true;
      }
    }).length >= 3) qualityScore += 15;

    return { atsScore: Math.min(100, atsScore), qualityScore: Math.min(100, qualityScore) };
  };

  const updatePersonalInfo = (info: Partial<ResumeData['personalInfo']>) => {
    setResumeData(prev => {
      const newData = {
        ...prev,
        personalInfo: { ...prev.personalInfo, ...info }
      };
      const scores = calculateScores(newData);
      return { ...newData, ...scores };
    });
  };

  const addSection = (section: Omit<ResumeSection, 'id' | 'order'>) => {
    const newSection: ResumeSection = {
      ...section,
      id: `${section.type}-${Date.now()}`,
      order: resumeData.sections.length,
    };
    
    setResumeData(prev => {
      const newData = {
        ...prev,
        sections: [...prev.sections, newSection]
      };
      const scores = calculateScores(newData);
      return { ...newData, ...scores };
    });
  };

  const updateSection = (id: string, updates: Partial<ResumeSection>) => {
    setResumeData(prev => {
      const newData = {
        ...prev,
        sections: prev.sections.map(section =>
          section.id === id ? { ...section, ...updates } : section
        )
      };
      const scores = calculateScores(newData);
      return { ...newData, ...scores };
    });
  };

  const removeSection = (id: string) => {
    setResumeData(prev => {
      const newData = {
        ...prev,
        sections: prev.sections.filter(section => section.id !== id)
      };
      const scores = calculateScores(newData);
      return { ...newData, ...scores };
    });
  };

  const reorderSections = (fromIndex: number, toIndex: number) => {
    setResumeData(prev => {
      const newSections = [...prev.sections];
      const [moved] = newSections.splice(fromIndex, 1);
      newSections.splice(toIndex, 0, moved);
      
      return {
        ...prev,
        sections: newSections.map((section, index) => ({
          ...section,
          order: index
        }))
      };
    });
  };

  const updateScores = (atsScore: number, qualityScore: number) => {
    setResumeData(prev => ({
      ...prev,
      atsScore,
      qualityScore
    }));
  };

  const setTemplate = (template: string) => {
    setResumeData(prev => ({
      ...prev,
      template
    }));
  };

  return (
    <ResumeContext.Provider
      value={{
        resumeData,
        updatePersonalInfo,
        addSection,
        updateSection,
        removeSection,
        reorderSections,
        updateScores,
        setTemplate,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};
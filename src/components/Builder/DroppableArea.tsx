import React, { ReactNode } from 'react';
import { useDragDrop } from '../../contexts/DragDropContext';
import { useResume } from '../../contexts/ResumeContext';

interface DroppableAreaProps {
  onDrop: () => void;
  className?: string;
  children: ReactNode;
}

const DroppableArea: React.FC<DroppableAreaProps> = ({ onDrop, className, children }) => {
  const { draggedItem, setDraggedItem, setIsDragging } = useDragDrop();
  const { addSection } = useResume();

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    
    if (draggedItem) {
      // Create new section based on dragged component
      addSection({
        type: draggedItem.type,
        title: draggedItem.component,
        content: getDefaultContent(draggedItem.type),
      });
      
      setDraggedItem(null);
      setIsDragging(false);
      onDrop();
    }
  };

  const getDefaultContent = (type: string) => {
    switch (type) {
      case 'personal-info':
        return {
          fullName: '',
          email: '',
          phone: '',
          location: '',
          linkedin: '',
          website: '',
        };
      case 'professional-summary':
        return {
          summary: '',
        };
      case 'work-experience':
        return {
          experiences: [],
        };
      case 'education':
        return {
          degrees: [],
        };
      case 'skills':
        return {
          skillCategories: [],
        };
      case 'projects':
        return {
          projects: [],
        };
      case 'certifications':
        return {
          certifications: [],
        };
      default:
        return {};
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className={className}
    >
      {children}
    </div>
  );
};

export default DroppableArea;
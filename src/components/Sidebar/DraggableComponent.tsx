import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';
import { useDragDrop } from '../../contexts/DragDropContext';

interface ComponentProps {
  id: string;
  type: string;
  title: string;
  icon: LucideIcon;
  description: string;
  required: boolean;
}

interface DraggableComponentProps {
  component: ComponentProps;
}

const DraggableComponent: React.FC<DraggableComponentProps> = ({ component }) => {
  const { setDraggedItem, setIsDragging } = useDragDrop();
  const Icon = component.icon;

  const handleDragStart = (e: React.DragEvent) => {
    setDraggedItem({
      id: component.id,
      type: component.type,
      component: component.title,
    });
    setIsDragging(true);
    
    // Set drag effect
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
    setIsDragging(false);
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className="flex items-center space-x-3 p-4 bg-white border border-slate-200 rounded-lg cursor-grab hover:shadow-md hover:border-blue-300 transition-all group active:cursor-grabbing"
    >
      <div className="flex-shrink-0 w-8 h-8 bg-blue-50 rounded-md flex items-center justify-center group-hover:bg-blue-100 transition-colors">
        <Icon className="w-4 h-4 text-blue-600" />
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center space-x-2">
          <h4 className="font-medium text-slate-900 truncate">{component.title}</h4>
          {component.required && (
            <span className="text-xs bg-red-100 text-red-800 px-2 py-0.5 rounded-full">Required</span>
          )}
        </div>
        <p className="text-xs text-slate-500 truncate">{component.description}</p>
      </div>
    </div>
  );
};

export default DraggableComponent;
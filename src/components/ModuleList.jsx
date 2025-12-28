import React from 'react';
import Module from './Module';
import ResourceList from './ResourceList';
import AddModuleButton from './AddModuleButton';
import AddResourceButton from './AddResourceButton';
import { useAppContext } from '../context/AppContext';
import './ModuleList.css';

const ModuleList = ({ modules, resources, searchQuery, setModuleRef }) => {
  const { reorderModules } = useAppContext();

  const rootResources = resources.filter((r) => !r.moduleId);

  const handleModuleDragEnd = (draggedModuleId, targetIndex) => {
    const draggedIndex = modules.findIndex((m) => m.id === draggedModuleId);
    if (draggedIndex !== -1 && draggedIndex !== targetIndex) {
      reorderModules(draggedIndex, targetIndex);
    }
  };

  return (
    <div className="module-list">
      <div className="root-resources-section">
        <div className="section-header">
          <h2 className="section-title">Resources</h2>
          <AddResourceButton moduleId={null} />
        </div>
        {rootResources.length > 0 && (
          <ResourceList resources={rootResources} moduleId={null} />
        )}
      </div>

      <div className="modules-section">
        <div className="section-header">
          <h2 className="section-title">Modules</h2>
          <AddModuleButton />
        </div>

        {modules.length === 0 && !searchQuery && (
          <div className="empty-state">
            <p>No modules yet. Click the button above to add your first module.</p>
          </div>
        )}

        {modules.map((module, index) => (
          <Module
            key={module.id}
            module={module}
            resources={resources.filter((r) => r.moduleId === module.id)}
            index={index}
            setModuleRef={setModuleRef}
            onDragEnd={handleModuleDragEnd}
          />
        ))}
      </div>
    </div>
  );
};

export default ModuleList;


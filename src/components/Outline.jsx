import React from 'react';
import { FiFolder, FiFile, FiLink } from 'react-icons/fi';
import './Outline.css';

const Outline = ({ modules, resources, highlightedModuleId, onModuleClick }) => {
  const getModuleResources = (moduleId) => {
    return resources.filter((r) => r.moduleId === moduleId);
  };

  const rootResources = resources.filter((r) => !r.moduleId);

  return (
    <div className="outline">
      <h2 className="outline-title">Outline</h2>
      <div className="outline-content">
        {rootResources.length > 0 && (
          <div className="outline-section">
            <div className="outline-section-title">Root Resources</div>
            {rootResources.map((resource) => (
              <div key={resource.id} className="outline-item outline-resource">
                {resource.type === 'link' ? (
                  <FiLink className="outline-icon" />
                ) : (
                  <FiFile className="outline-icon" />
                )}
                <span className="outline-item-name">{resource.name}</span>
              </div>
            ))}
          </div>
        )}

        {modules.map((module) => {
          const moduleResources = getModuleResources(module.id);
          return (
            <div key={module.id} className="outline-section">
              <div
                className={`outline-module ${highlightedModuleId === module.id ? 'highlighted' : ''}`}
                onClick={() => onModuleClick(module.id)}
              >
                <FiFolder className="outline-icon" />
                <span className="outline-item-name">{module.name}</span>
                <span className="outline-resource-count">({moduleResources.length})</span>
              </div>
              {moduleResources.length > 0 && (
                <div className="outline-resources">
                  {moduleResources.map((resource) => (
                    <div key={resource.id} className="outline-item outline-resource">
                      {resource.type === 'link' ? (
                        <FiLink className="outline-icon" />
                      ) : (
                        <FiFile className="outline-icon" />
                      )}
                      <span className="outline-item-name">{resource.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {modules.length === 0 && rootResources.length === 0 && (
          <div className="outline-empty">No modules or resources yet</div>
        )}
      </div>
    </div>
  );
};

export default Outline;



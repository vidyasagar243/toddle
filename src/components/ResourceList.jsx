import React from 'react';
import Resource from './Resource';

const ResourceList = ({ resources, moduleId }) => {
  if (resources.length === 0) {
    return null;
  }

  return (
    <div className="resource-list">
      {resources.map((resource, index) => (
        <Resource
          key={resource.id}
          resource={resource}
          moduleId={moduleId}
          index={index}
        />
      ))}
    </div>
  );
};

export default ResourceList;



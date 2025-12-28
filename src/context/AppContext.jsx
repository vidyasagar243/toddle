import React, { createContext, useContext, useState, useCallback } from 'react';
import { generateId } from '../utils/dataModel';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [modules, setModules] = useState([]);
  const [resources, setResources] = useState([]);

  // Module operations
  const addModule = useCallback((name = 'New Module') => {
    const newModule = {
      id: generateId(),
      name,
      createdAt: Date.now(),
    };
    setModules((prev) => [...prev, newModule]);
    return newModule;
  }, []);

  const updateModule = useCallback((id, updates) => {
    setModules((prev) =>
      prev.map((module) => (module.id === id ? { ...module, ...updates } : module))
    );
  }, []);

  const deleteModule = useCallback((id) => {
    setModules((prev) => prev.filter((module) => module.id !== id));
    // Move resources from deleted module to root (moduleId = null)
    setResources((prev) =>
      prev.map((resource) =>
        resource.moduleId === id ? { ...resource, moduleId: null } : resource
      )
    );
  }, []);

  const reorderModules = useCallback((startIndex, endIndex) => {
    setModules((prev) => {
      const result = Array.from(prev);
      const [removed] = result.splice(startIndex, 1);
      result.splice(endIndex, 0, removed);
      return result;
    });
  }, []);

  // Resource operations
  const addResource = useCallback((resourceData) => {
    const newResource = {
      id: generateId(),
      ...resourceData,
      createdAt: Date.now(),
    };
    setResources((prev) => [...prev, newResource]);
    return newResource;
  }, []);

  const addFileResource = useCallback((file, moduleId = null) => {
    const reader = new FileReader();
    return new Promise((resolve, reject) => {
      reader.onload = (e) => {
        const resource = {
          type: 'file',
          name: file.name,
          file: file,
          url: e.target.result,
          moduleId,
          fileType: file.type,
        };
        const newResource = addResource(resource);
        resolve(newResource);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }, [addResource]);

  const addLinkResource = useCallback((url, name, moduleId = null) => {
    const resource = {
      type: 'link',
      name: name || url,
      url,
      moduleId,
    };
    return addResource(resource);
  }, [addResource]);

  const updateResource = useCallback((id, updates) => {
    setResources((prev) =>
      prev.map((resource) => (resource.id === id ? { ...resource, ...updates } : resource))
    );
  }, []);

  const deleteResource = useCallback((id) => {
    setResources((prev) => prev.filter((resource) => resource.id !== id));
  }, []);

  const moveResource = useCallback((resourceId, targetModuleId) => {
    setResources((prev) =>
      prev.map((resource) =>
        resource.id === resourceId ? { ...resource, moduleId: targetModuleId } : resource
      )
    );
  }, []);

  const reorderResources = useCallback((moduleId, startIndex, endIndex) => {
    setResources((prev) => {
      const moduleResources = prev.filter((r) => r.moduleId === moduleId);
      const otherResources = prev.filter((r) => r.moduleId !== moduleId);
      const result = Array.from(moduleResources);
      const [removed] = result.splice(startIndex, 1);
      result.splice(endIndex, 0, removed);
      return [...otherResources, ...result];
    });
  }, []);

  const reorderResourceBetweenModules = useCallback(
    (resourceId, sourceModuleId, targetModuleId, targetIndex) => {
      setResources((prev) => {
        const resource = prev.find((r) => r.id === resourceId);
        if (!resource) return prev;

        const sourceResources = prev.filter((r) => r.moduleId === sourceModuleId && r.id !== resourceId);
        const targetResources = prev.filter((r) => r.moduleId === targetModuleId);
        const otherResources = prev.filter(
          (r) => r.moduleId !== sourceModuleId && r.moduleId !== targetModuleId && r.id !== resourceId
        );

        const newTargetResources = Array.from(targetResources);
        newTargetResources.splice(targetIndex, 0, { ...resource, moduleId: targetModuleId });

        return [...otherResources, ...sourceResources, ...newTargetResources];
      });
    },
    []
  );

  const value = {
    modules,
    resources,
    addModule,
    updateModule,
    deleteModule,
    reorderModules,
    addResource,
    addFileResource,
    addLinkResource,
    updateResource,
    deleteResource,
    moveResource,
    reorderResources,
    reorderResourceBetweenModules,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};



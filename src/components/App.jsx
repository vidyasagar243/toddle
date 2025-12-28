import React, { useState, useEffect, useRef } from 'react';
import { AppProvider, useAppContext } from '../context/AppContext';
import ModuleList from './ModuleList';
import Outline from './Outline';
import SearchBar from './SearchBar';
import './App.css';

const AppContent = () => {
  const { modules, resources } = useAppContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedModuleId, setHighlightedModuleId] = useState(null);
  const moduleRefs = useRef({});

  // Elegant cursor effect - subtle and refined
  useEffect(() => {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
      position: fixed;
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: rgba(74, 144, 226, 0.5);
      pointer-events: none;
      z-index: 9999;
      transform: translate(-50%, -50%);
      transition: all 0.25s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      opacity: 0;
      box-shadow: 0 0 6px rgba(74, 144, 226, 0.3);
    `;
    document.body.appendChild(cursor);

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let isOnInteractive = false;

    const updateCursor = () => {
      cursorX += (mouseX - cursorX) * 0.2;
      cursorY += (mouseY - cursorY) * 0.2;
      cursor.style.left = `${cursorX}px`;
      cursor.style.top = `${cursorY}px`;
      requestAnimationFrame(updateCursor);
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Check if hovering over interactive element
      const target = e.target;
      const isInteractive = target.closest('button, a, input, [role="button"], .module, .resource, .outline-module, .search-input');
      
      if (isInteractive && !isOnInteractive) {
        isOnInteractive = true;
        cursor.style.opacity = '1';
        cursor.style.width = '6px';
        cursor.style.height = '6px';
      } else if (!isInteractive && isOnInteractive) {
        isOnInteractive = false;
        cursor.style.opacity = '0';
        cursor.style.width = '4px';
        cursor.style.height = '4px';
        cursor.style.background = 'rgba(74, 144, 226, 0.5)';
        cursor.style.border = 'none';
        cursor.style.boxShadow = '0 0 6px rgba(74, 144, 226, 0.3)';
      }
    };

    // Enhanced effect on buttons
    const handleButtonHover = (e) => {
      if (e.target.matches('button, a, [role="button"]')) {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursor.style.background = 'rgba(74, 144, 226, 0.15)';
        cursor.style.border = '1.5px solid rgba(74, 144, 226, 0.5)';
        cursor.style.boxShadow = '0 0 10px rgba(74, 144, 226, 0.4)';
      }
    };

    const handleButtonLeave = () => {
      cursor.style.width = '6px';
      cursor.style.height = '6px';
      cursor.style.background = 'rgba(74, 144, 226, 0.5)';
      cursor.style.border = 'none';
      cursor.style.boxShadow = '0 0 6px rgba(74, 144, 226, 0.3)';
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleButtonHover);
    document.addEventListener('mouseout', handleButtonLeave);
    updateCursor();

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleButtonHover);
      document.removeEventListener('mouseout', handleButtonLeave);
      if (cursor.parentNode) cursor.parentNode.removeChild(cursor);
    };
  }, []);

  // Filter data based on search
  const getFilteredData = () => {
    if (!searchQuery.trim()) {
      return { modules, resources };
    }

    const query = searchQuery.toLowerCase();
    const filteredModules = modules.filter((module) =>
      module.name.toLowerCase().includes(query)
    );
    const filteredResources = resources.filter((resource) =>
      resource.name.toLowerCase().includes(query)
    );

    // If a module matches, include all its resources
    const moduleIds = new Set(filteredModules.map((m) => m.id));
    filteredModules.forEach((module) => {
      resources
        .filter((r) => r.moduleId === module.id)
        .forEach((r) => {
          if (!filteredResources.find((fr) => fr.id === r.id)) {
            filteredResources.push(r);
          }
        });
    });

    // If a resource matches, include its parent module
    filteredResources.forEach((resource) => {
      if (resource.moduleId) {
        const parentModule = modules.find((m) => m.id === resource.moduleId);
        if (parentModule && !filteredModules.find((fm) => fm.id === parentModule.id)) {
          filteredModules.push(parentModule);
        }
      }
    });

    return { modules: filteredModules, resources: filteredResources };
  };

  const { modules: displayModules, resources: displayResources } = getFilteredData();

  // Handle scroll to highlight active module
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset for better UX

      for (const [moduleId, element] of Object.entries(moduleRefs.current)) {
        if (element) {
          const rect = element.getBoundingClientRect();
          const elementTop = rect.top + window.scrollY;

          if (scrollPosition >= elementTop && scrollPosition < elementTop + rect.height) {
            setHighlightedModuleId(moduleId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [modules]);

  const setModuleRef = (id, element) => {
    if (element) {
      moduleRefs.current[id] = element;
    } else {
      delete moduleRefs.current[id];
    }
  };

  const scrollToModule = (moduleId) => {
    const element = moduleRefs.current[moduleId];
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setHighlightedModuleId(moduleId);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Course Builder</h1>
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      </header>
      <div className="app-container">
        <aside className="sidebar">
          <Outline
            modules={displayModules}
            resources={displayResources}
            highlightedModuleId={highlightedModuleId}
            onModuleClick={scrollToModule}
          />
        </aside>
        <main className="main-content">
          <ModuleList
            modules={displayModules}
            resources={displayResources}
            searchQuery={searchQuery}
            setModuleRef={setModuleRef}
          />
        </main>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;



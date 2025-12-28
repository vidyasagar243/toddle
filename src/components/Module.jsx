import React, { useState } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { FiFolder, FiEdit2, FiTrash2, FiMenu } from 'react-icons/fi';
import { useAppContext } from '../context/AppContext';
import ResourceList from './ResourceList';
import AddResourceButton from './AddResourceButton';
import './Module.css';

const ItemTypes = {
  MODULE: 'module',
  RESOURCE: 'resource',
};

const Module = ({ module, resources, index, setModuleRef, onDragEnd }) => {
  const { updateModule, deleteModule, moveResource } = useAppContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(module.name);

  const [{ isDragging }, dragRef] = useDrag({
    type: ItemTypes.MODULE,
    item: { id: module.id, index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [{ isOver: isModuleOver }, moduleDropRef] = useDrop({
    accept: ItemTypes.MODULE,
    drop: (draggedItem) => {
      if (draggedItem.id !== module.id) {
        onDragEnd(draggedItem.id, index);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver() && monitor.getItemType() === ItemTypes.MODULE,
    }),
  });

  const [{ isOver: isResourceOver }, resourceDropRef] = useDrop({
    accept: ItemTypes.RESOURCE,
    drop: (draggedItem) => {
      if (draggedItem.moduleId !== module.id) {
        moveResource(draggedItem.id, module.id);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver() && monitor.getItemType() === ItemTypes.RESOURCE,
    }),
  });

  const handleEdit = () => {
    setIsEditing(true);
    setEditName(module.name);
  };

  const handleSave = () => {
    if (editName.trim()) {
      updateModule(module.id, { name: editName.trim() });
    } else {
      setEditName(module.name);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditName(module.name);
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${module.name}"? Resources will be moved to root.`)) {
      deleteModule(module.id);
    }
  };

  const combineDropRefs = (node) => {
    const resourceRef = resourceDropRef(node);
    const moduleRef = moduleDropRef(resourceRef);
    dragRef(moduleRef);
    if (node) {
      setModuleRef(module.id, node);
    }
  };

  return (
    <div
      ref={combineDropRefs}
      className={`module ${isDragging ? 'dragging' : ''} ${isModuleOver ? 'drag-over-module' : ''} ${isResourceOver ? 'drag-over-resource' : ''}`}
    >
      <div className="module-header">
        <div className="module-drag-handle">
          <FiMenu />
        </div>
        <FiFolder className="module-icon" />
        {isEditing ? (
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyPress}
            className="module-name-input"
            autoFocus
          />
        ) : (
          <h3 className="module-name" onClick={handleEdit}>
            {module.name}
          </h3>
        )}
        <div className="module-actions">
          <button onClick={handleEdit} className="module-action-btn" aria-label="Rename module">
            <FiEdit2 />
          </button>
          <button onClick={handleDelete} className="module-action-btn" aria-label="Delete module">
            <FiTrash2 />
          </button>
        </div>
      </div>
      <div className="module-content">
        <ResourceList resources={resources} moduleId={module.id} />
        <AddResourceButton moduleId={module.id} />
      </div>
    </div>
  );
};

export default Module;


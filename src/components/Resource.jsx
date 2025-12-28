import React, { useState } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { FiFile, FiLink, FiEdit2, FiTrash2, FiMenu, FiExternalLink } from 'react-icons/fi';
import { useAppContext } from '../context/AppContext';
import ImagePreviewModal from './ImagePreviewModal';
import PDFPreviewModal from './PDFPreviewModal';
import './Resource.css';

const ItemTypes = {
  MODULE: 'module',
  RESOURCE: 'resource',
};

const Resource = ({ resource, moduleId, index }) => {
  const { updateResource, deleteResource, reorderResources, reorderResourceBetweenModules } =
    useAppContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(resource.name);
  const [editUrl, setEditUrl] = useState(resource.type === 'link' ? resource.url : '');
  const [showImagePreview, setShowImagePreview] = useState(false);
  const [showPDFPreview, setShowPDFPreview] = useState(false);

  const [{ isDragging }, dragRef] = useDrag({
    type: ItemTypes.RESOURCE,
    item: { id: resource.id, moduleId, index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [{ isOver }, dropRef] = useDrop({
    accept: ItemTypes.RESOURCE,
    drop: (draggedItem) => {
      if (draggedItem.id !== resource.id) {
        if (draggedItem.moduleId === moduleId) {
          // Reorder within same module
          reorderResources(moduleId, draggedItem.index, index);
        } else {
          // Move between modules
          reorderResourceBetweenModules(draggedItem.id, draggedItem.moduleId, moduleId, index);
        }
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  const handleEdit = () => {
    setIsEditing(true);
    setEditName(resource.name);
    if (resource.type === 'link') {
      setEditUrl(resource.url);
    }
  };

  const handleSave = () => {
    if (editName.trim()) {
      const updates = { name: editName.trim() };
      if (resource.type === 'link' && editUrl.trim()) {
        updates.url = editUrl.trim();
      }
      updateResource(resource.id, updates);
    } else {
      setEditName(resource.name);
      if (resource.type === 'link') {
        setEditUrl(resource.url);
      }
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditName(resource.name);
    if (resource.type === 'link') {
      setEditUrl(resource.url);
    }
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
    if (window.confirm(`Are you sure you want to delete "${resource.name}"?`)) {
      deleteResource(resource.id);
    }
  };

  const handleOpen = () => {
    if (resource.type === 'link') {
      window.open(resource.url, '_blank', 'noopener,noreferrer');
    } else if (resource.url) {
      window.open(resource.url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleResourceClick = (e) => {
    // Don't trigger if clicking on action buttons or drag handle
    if (
      e.target.closest('.resource-actions') ||
      e.target.closest('.resource-drag-handle') ||
      e.target.closest('.resource-edit-form')
    ) {
      return;
    }

    // Don't trigger if we're editing
    if (isEditing) {
      return;
    }

    if (resource.type === 'link') {
      window.open(resource.url, '_blank', 'noopener,noreferrer');
    } else if (resource.type === 'file') {
      const isPDF = resource.fileType?.includes('pdf');
      const isImage = resource.fileType?.includes('image');
      
      if (isPDF) {
        setShowPDFPreview(true);
      } else if (isImage) {
        setShowImagePreview(true);
      }
    }
  };

  const isClickable = !isEditing && (
    resource.type === 'link' ||
    (resource.type === 'file' && resource.url)
  );

  return (
    <>
      <div
        ref={(node) => dragRef(dropRef(node))}
        className={`resource ${isDragging ? 'dragging' : ''} ${isOver ? 'drag-over' : ''} ${isClickable ? 'clickable' : ''}`}
        onClick={handleResourceClick}
      >
      <div className="resource-drag-handle">
        <FiMenu />
      </div>
      <div className="resource-icon">
        {resource.type === 'link' ? <FiLink /> : <FiFile />}
      </div>
      <div className="resource-content">
        {isEditing ? (
          <div className="resource-edit-form">
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onKeyDown={handleKeyPress}
              className="resource-name-input"
              placeholder="Resource name"
              autoFocus
            />
            {resource.type === 'link' && (
              <input
                type="url"
                value={editUrl}
                onChange={(e) => setEditUrl(e.target.value)}
                onKeyDown={handleKeyPress}
                className="resource-url-input"
                placeholder="https://..."
              />
            )}
            <div className="resource-edit-actions">
              <button onClick={handleSave} className="resource-edit-btn save">
                Save
              </button>
              <button onClick={handleCancel} className="resource-edit-btn cancel">
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="resource-info">
              <span 
                className="resource-name" 
                onClick={(e) => {
                  e.stopPropagation();
                  handleEdit();
                }}
              >
                {resource.name}
              </span>
              {resource.type === 'link' && (
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resource-url"
                  onClick={(e) => e.stopPropagation()}
                >
                  {resource.url}
                </a>
              )}
              {resource.type === 'file' && (
                <span className="resource-file-info">
                  {resource.fileType?.includes('pdf') ? 'PDF' : 'Image'}
                </span>
              )}
            </div>
            <div className="resource-actions">
              {resource.type === 'link' && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpen();
                  }}
                  className="resource-action-btn"
                  aria-label="Open link"
                >
                  <FiExternalLink />
                </button>
              )}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleEdit();
                }}
                className="resource-action-btn"
                aria-label="Edit resource"
              >
                <FiEdit2 />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete();
                }}
                className="resource-action-btn"
                aria-label="Delete resource"
              >
                <FiTrash2 />
              </button>
            </div>
          </>
        )}
        </div>
      </div>
      {showImagePreview && resource.type === 'file' && resource.url && (
        <ImagePreviewModal
          imageUrl={resource.url}
          imageName={resource.name}
          onClose={() => setShowImagePreview(false)}
        />
      )}
      {showPDFPreview && resource.type === 'file' && resource.url && (
        <PDFPreviewModal
          pdfUrl={resource.url}
          pdfName={resource.name}
          onClose={() => setShowPDFPreview(false)}
        />
      )}
    </>
  );
};

export default Resource;


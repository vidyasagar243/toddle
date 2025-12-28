import React, { useRef, useState } from 'react';
import { FiPlus, FiUpload, FiLink } from 'react-icons/fi';
import { useAppContext } from '../context/AppContext';
import './AddResourceButton.css';

const AddResourceButton = ({ moduleId = null }) => {
  const { addFileResource, addLinkResource } = useAppContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLinkInputVisible, setIsLinkInputVisible] = useState(false);
  const [linkUrl, setLinkUrl] = useState('');
  const [linkName, setLinkName] = useState('');
  const fileInputRef = useRef(null);

  const handleFileSelect = async (e) => {
    const files = Array.from(e.target.files);
    for (const file of files) {
      try {
        await addFileResource(file, moduleId);
      } catch (error) {
        console.error('Error adding file:', error);
        alert(`Error adding file ${file.name}`);
      }
    }
    fileInputRef.current.value = '';
    setIsMenuOpen(false);
  };

  const handleAddLink = () => {
    if (linkUrl.trim()) {
      addLinkResource(linkUrl.trim(), linkName.trim() || linkUrl.trim(), moduleId);
      setLinkUrl('');
      setLinkName('');
      setIsLinkInputVisible(false);
      setIsMenuOpen(false);
    }
  };

  const handleCancelLink = () => {
    setLinkUrl('');
    setLinkName('');
    setIsLinkInputVisible(false);
    setIsMenuOpen(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddLink();
    } else if (e.key === 'Escape') {
      handleCancelLink();
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  if (isLinkInputVisible) {
    return (
      <div className="add-resource-link-form">
        <input
          type="url"
          value={linkUrl}
          onChange={(e) => setLinkUrl(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="https://..."
          className="add-resource-input"
          autoFocus
        />
        <input
          type="text"
          value={linkName}
          onChange={(e) => setLinkName(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Link name (optional)"
          className="add-resource-input"
        />
        <div className="add-resource-link-actions">
          <button onClick={handleAddLink} className="add-resource-link-btn save">
            Add
          </button>
          <button onClick={handleCancelLink} className="add-resource-link-btn cancel">
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="add-resource-container">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*,.pdf"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
      />
      {isMenuOpen ? (
        <div className="add-resource-menu">
          <button onClick={handleUploadClick} className="add-resource-menu-item">
            <FiUpload />
            <span>Upload File</span>
          </button>
          <button
            onClick={() => setIsLinkInputVisible(true)}
            className="add-resource-menu-item"
          >
            <FiLink />
            <span>Add Link</span>
          </button>
          <button
            onClick={() => setIsMenuOpen(false)}
            className="add-resource-menu-item cancel"
          >
            Cancel
          </button>
        </div>
      ) : (
        <button onClick={() => setIsMenuOpen(true)} className="add-resource-button">
          <FiPlus />
          <span>Add Resource</span>
        </button>
      )}
    </div>
  );
};

export default AddResourceButton;



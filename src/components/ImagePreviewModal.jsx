import React, { useEffect } from 'react';
import { FiX } from 'react-icons/fi';
import './ImagePreviewModal.css';

const ImagePreviewModal = ({ imageUrl, imageName, onClose }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="image-preview-modal" onClick={handleBackdropClick}>
      <div className="image-preview-content">
        <button
          className="image-preview-close"
          onClick={onClose}
          aria-label="Close preview"
        >
          <FiX />
        </button>
        <img src={imageUrl} alt={imageName} className="image-preview-img" />
        <div className="image-preview-name">{imageName}</div>
      </div>
    </div>
  );
};

export default ImagePreviewModal;



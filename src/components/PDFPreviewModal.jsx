import React, { useEffect } from 'react';
import { FiX } from 'react-icons/fi';
import './PDFPreviewModal.css';

const PDFPreviewModal = ({ pdfUrl, pdfName, onClose }) => {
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

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = pdfName || 'document.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="pdf-preview-modal" onClick={handleBackdropClick}>
      <div className="pdf-preview-content">
        <div className="pdf-preview-header">
          <div className="pdf-preview-name">{pdfName}</div>
          <div className="pdf-preview-actions">
            <button
              onClick={handleDownload}
              className="pdf-preview-btn"
              aria-label="Download PDF"
            >
              Download
            </button>
            <button
              onClick={onClose}
              className="pdf-preview-close"
              aria-label="Close preview"
            >
              <FiX />
            </button>
          </div>
        </div>
        <div className="pdf-preview-container">
          <iframe
            src={pdfUrl}
            title={pdfName}
            className="pdf-preview-iframe"
          />
        </div>
      </div>
    </div>
  );
};

export default PDFPreviewModal;



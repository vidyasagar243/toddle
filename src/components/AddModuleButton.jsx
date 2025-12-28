import React, { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import { useAppContext } from '../context/AppContext';
import './AddModuleButton.css';

const AddModuleButton = () => {
  const { addModule } = useAppContext();
  const [isInputVisible, setIsInputVisible] = useState(false);
  const [moduleName, setModuleName] = useState('');

  const handleAdd = () => {
    if (moduleName.trim()) {
      addModule(moduleName.trim());
      setModuleName('');
      setIsInputVisible(false);
    }
  };

  const handleCancel = () => {
    setModuleName('');
    setIsInputVisible(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAdd();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  if (isInputVisible) {
    return (
      <div className="add-module-input-container">
        <input
          type="text"
          value={moduleName}
          onChange={(e) => setModuleName(e.target.value)}
          onKeyDown={handleKeyPress}
          onBlur={handleCancel}
          placeholder="Module name"
          className="add-module-input"
          autoFocus
        />
      </div>
    );
  }

  return (
    <button onClick={() => setIsInputVisible(true)} className="add-module-button">
      <FiPlus />
      <span>Add Module</span>
    </button>
  );
};

export default AddModuleButton;



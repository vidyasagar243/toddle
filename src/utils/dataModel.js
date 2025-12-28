// Generate unique IDs
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Resource types
export const RESOURCE_TYPES = {
  FILE: 'file',
  LINK: 'link',
};

// File types
export const FILE_TYPES = {
  PDF: 'application/pdf',
  IMAGE: 'image',
};



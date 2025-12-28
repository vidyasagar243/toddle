# Setup Instructions for Course Builder

## Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn package manager

## Installation Steps

1. **Extract the project** (if you received it as a ZIP file)
   - Unzip the file to your desired location
   - Navigate to the project directory in your terminal

2. **Install dependencies**
   ```bash
   npm install
   ```
   This will install all required packages including:
   - React 18
   - Vite (build tool)
   - react-dnd (drag and drop)
   - react-icons (icons)

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

4. **Build for production** (optional)
   ```bash
   npm run build
   ```
   This creates an optimized production build in the `dist` folder

5. **Preview production build** (optional)
   ```bash
   npm run preview
   ```
   This serves the production build locally

## Troubleshooting

- If you encounter port conflicts, Vite will automatically try the next available port
- If dependencies fail to install, try deleting `node_modules` and `package-lock.json`, then run `npm install` again
- For Windows users, if you encounter path length issues, ensure you're using a recent version of Node.js

## Project Structure

```
course-builder/
├── src/
│   ├── components/       # React components
│   ├── context/          # State management (React Context)
│   ├── utils/            # Utility functions
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles
├── index.html            # HTML template
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
└── README.md             # Project documentation
```

## Features Overview

- ✅ Add, rename, and delete modules
- ✅ Upload files (PDFs, images) as resources
- ✅ Add links as resources
- ✅ Edit and delete resources
- ✅ Drag and drop to reorder modules
- ✅ Drag and drop to reorder resources within modules
- ✅ Drag and drop to move resources between modules
- ✅ Outline view with scroll-to navigation
- ✅ Auto-highlighting of active module on scroll
- ✅ Search functionality for modules and resources



# Course Builder

A modern React application for building and organizing course content. This tool allows users to create modules, add resources (files and links), and organize them with drag-and-drop functionality.

## Features

- **Module Management**: Create, rename, and delete modules
- **Resource Management**: 
  - Upload files (PDFs and images)
  - Add links as resources
  - Rename and delete resources
- **Drag and Drop**: Reorder modules and resources, move resources between modules
- **Outline View**: Navigate through modules and resources, with auto-highlighting on scroll
- **Search**: Search for modules and resources with intelligent filtering

## Tech Stack

- React 18
- Vite (build tool)
- react-dnd (drag and drop)
- react-icons (icons)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone or download the repository
2. Install dependencies:

```bash
npm install
```

### Running the Application

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # React components
│   ├── App.jsx         # Main app component
│   ├── Module.jsx      # Module component
│   ├── Resource.jsx    # Resource component
│   ├── ModuleList.jsx  # List of modules
│   ├── ResourceList.jsx # List of resources
│   ├── Outline.jsx     # Outline sidebar
│   ├── SearchBar.jsx   # Search functionality
│   ├── AddModuleButton.jsx
│   └── AddResourceButton.jsx
├── context/            # React Context for state management
│   └── AppContext.jsx
├── utils/              # Utility functions
│   └── dataModel.js
├── main.jsx           # Entry point
└── index.css          # Global styles
```

## Usage

### Adding a Module

1. Click the "Add Module" button
2. Enter a module name
3. Press Enter or click outside to save

### Adding Resources

1. Click "Add Resource" button
2. Choose either:
   - **Upload File**: Select files from your device (PDFs or images)
   - **Add Link**: Enter a URL and optional name

### Editing and Deleting

- Click on a module or resource name to edit
- Use the edit/delete buttons in the action menu
- Resources can be renamed and links can have both name and URL edited

### Drag and Drop

- Drag modules by the grip icon to reorder them
- Drag resources to reorder within a module or move between modules
- Drop zones are highlighted when hovering

### Outline Navigation

- The sidebar shows all modules and resources
- Click a module in the outline to scroll to it
- The outline automatically highlights the module currently in view

### Search

- Use the search bar to filter modules and resources
- Matching modules show with all their resources
- Matching resources show with their parent module

## Notes

- File uploads are stored locally using FileReader API (no backend required)
- All data is stored in React state (no persistence on page refresh)
- The application is fully responsive and works on mobile devices

## Deployment

This application can be deployed to:
- Netlify
- Vercel
- Any static hosting service

Simply build the project and upload the `dist` folder.



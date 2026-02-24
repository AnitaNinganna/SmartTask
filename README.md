# Smart Task Management Dashboard

A modern, interactive task management dashboard built with React.js that allows users to create, manage, and track tasks efficiently. Features a beautiful UI with dark mode, keyboard shortcuts, and smooth animations.

## Features

- **Enhanced Modal Form**: Full-screen modal with proper centering, ESC key support, and click-outside-to-close
- **Advanced Form Validation**: Real-time validation with character counters, error messages, and visual feedback
- **Interactive Elements**: Priority indicators, category icons, loading states, and smooth animations
- **Responsive Design**: Optimized for desktop, tablet, and mobile with adaptive layouts
- **Accessibility**: Proper labels, ARIA attributes, keyboard navigation, and focus management
- **Add Tasks**: Create new tasks with title, description, priority, category, and due date with comprehensive validation
- **Edit & Delete**: Modify or remove existing tasks with modal-based editing
- **Status Tracking**: Track task status (To Do, In Progress, Completed) with visual indicators
- **Advanced Filtering**: Filter tasks by status, priority, and category
- **Multiple Sorting Options**: Sort by due date, priority, creation date, or title
- **Search Functionality**: Search tasks by title or description
- **Data Persistence**: All data and settings saved in browser localStorage
- **Enhanced Dashboard Summary**: Overview with summary cards, progress bar, and priority breakdown
- **Import/Export**: Download tasks as JSON or import from file
- **Sample Data**: Add sample tasks for quick testing
- **Dark Mode**: Toggle between light and dark themes
- **Keyboard Shortcuts**: 
  - `Ctrl+N`: Open add task modal
  - `Ctrl+F`: Focus on search
  - `Ctrl+D`: Toggle dark mode
  - `Ctrl+S`: Export tasks
  - `ESC`: Close modal
- **Visual Enhancements**: 
  - Color-coded priority badges with indicators
  - Status-based styling with smooth transitions
  - Character counters and validation feedback
  - Loading states and micro-animations
  - Overdue task highlighting
  - Enhanced empty states
  - Notification messages with close buttons
- **Form Features**: 
  - Character limits with visual warnings
  - Priority color indicators
  - Category icons
  - Date validation
  - Auto-focus and form reset
- **Help System**: Built-in help modal with keyboard shortcuts
- **Error Handling**: Comprehensive error handling and user feedback
- **Help System**: Built-in help modal with keyboard shortcuts
- **Responsive Design**: Optimized for desktop and mobile
- **Error Handling**: Error boundary for graceful error management

## Tech Stack

- React.js (Functional Components with Hooks)
- JavaScript (ES6+)
- CSS with animations
- Browser localStorage API
- Vite (build tool)
- ESLint (code quality)

## Tech Stack

- React.js (Functional Components)
- JavaScript (ES6+)
- CSS
- Browser localStorage API
- Vite (build tool)

## Setup & Installation

1. Clone the repository
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
4. Open http://localhost:5173 in your browser

## Build for Production

`npm run build`

## Project Structure

```
src/
├── components/
│   ├── TaskForm.jsx       # Task creation form with validation
│   ├── TaskItem.jsx       # Individual task display and editing
│   ├── TaskList.jsx       # Task list with filtering and sorting
│   ├── Dashboard.jsx      # Summary dashboard with cards and charts
│   └── ErrorBoundary.jsx  # Error handling component
├── App.jsx                # Main application component
├── App.css                # Main styles with dark mode
├── index.css              # Global styles
└── main.jsx              # Application entry point
```

## Usage

- **Adding Tasks**: Click "Add New Task" button or press `Ctrl+N` to open the modal form
- **Editing**: Click "Edit" on any task to open the edit modal
- **Status Management**: Change task status using the colored dropdown
- **Filtering & Sorting**: Use the filter controls and sorting options below the form
- **Search**: Type in the search box to find tasks by title or description
- **Keyboard Shortcuts**: Press `Ctrl+N` for new task modal, `Ctrl+F` for search, `Ctrl+D` for dark mode
- **Import/Export**: Use the import button to load tasks from JSON, export to save your data
- **Dark Mode**: Toggle between light and dark themes using the button or `Ctrl+D`
- **Help**: Click the help button for keyboard shortcuts reference
- **Data Persistence**: All data is automatically saved to your browser

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run `npm run lint` and `npm run build`
5. Submit a pull request

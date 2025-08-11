# Electron PDF Reader & Creator

A modern PDF reader and creator application built with Electron, React, and TypeScript. This application provides a clean and intuitive interface for both viewing and creating PDF documents with features like zoom, page navigation, file opening, and PDF creation with various content types.

## Features

### PDF Reading

- 📄 Open and view PDF files
- 🔍 Zoom in/out functionality
- 📖 Page navigation with input field
- 🎨 Modern, clean UI design
- ⚡ Fast rendering with PDF.js
- 🔒 Secure file handling with context isolation

### PDF Creation

- ✏️ Create new PDF documents from scratch
- 📝 Add different content types: headers, paragraphs, text, tables
- 🎯 Real-time preview of PDF layout
- 📐 Position content with X/Y coordinates
- 🔤 Customize font sizes and styles
- 💾 Save PDFs to local filesystem
- 🎨 Visual content editor with drag-and-drop interface

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd electron-pdf
```

2. Install dependencies:

```bash
npm install
```

## Development

To run the application in development mode:

```bash
npm run dev
```

This will start both the Vite development server for the React app and the Electron main process.

## Building

To build the application for production:

```bash
npm run build
```

This will create the production build in the `dist` directory.

## Distribution

To create distributable packages:

```bash
npm run dist
```

This will create platform-specific installers in the `release` directory.

## Project Structure

```
electron-pdf/
├── src/
│   ├── main/           # Electron main process
│   │   ├── main.ts     # Main process entry point
│   │   └── preload.ts  # Preload script for IPC
│   ├── components/     # React components
│   │   ├── PDFViewer.tsx
│   │   └── Toolbar.tsx
│   ├── App.tsx         # Main React component
│   ├── main.tsx        # React entry point
│   ├── index.css       # Global styles
│   └── App.css         # Component styles
├── dist/               # Build output
├── package.json        # Project configuration
├── tsconfig.json       # TypeScript config
├── vite.config.ts      # Vite configuration
└── README.md           # This file
```

## Usage

### PDF Reading

1. Launch the application
2. Click "Open PDF" to select a PDF file
3. Use the toolbar to navigate between pages
4. Adjust zoom level using the zoom controls
5. Navigate pages using the page input field or arrow buttons

### PDF Creation

1. Click "New PDF" or switch to "Creator" mode
2. Use the content editor to add different elements:
   - **Headers**: Add titles with customizable font sizes
   - **Paragraphs**: Add long text content with automatic wrapping
   - **Text**: Add simple text elements
   - **Tables**: Add tabular data (comma-separated format)
3. Customize each element's properties:
   - Position (X/Y coordinates)
   - Font size
   - Font style (bold for headers)
4. Preview your document in real-time
5. Click "Create PDF" to generate and view the PDF
6. Click "Save PDF" to save the document to your computer

## Technologies Used

- **Electron**: Cross-platform desktop application framework
- **React**: UI library for building user interfaces
- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast build tool and development server
- **react-pdf**: PDF rendering library
- **PDF.js**: PDF parsing and rendering engine
- **jsPDF**: PDF generation library
- **html2canvas**: HTML to canvas conversion for previews

## Security

The application uses Electron's context isolation to ensure secure communication between the main and renderer processes. File operations are handled through IPC (Inter-Process Communication) with proper validation.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Troubleshooting

### Common Issues

1. **PDF not loading**: Ensure the PDF file is not corrupted and is accessible
2. **Build errors**: Make sure all dependencies are installed with `npm install`
3. **Electron not starting**: Check that Node.js version is 16 or higher

### Development Tips

- Use `npm run dev` for development with hot reload
- Check the browser console for React-related errors
- Check the Electron main process console for backend errors
- Use the DevTools in development mode for debugging

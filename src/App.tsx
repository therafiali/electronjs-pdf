import React, { useState } from "react";
import PDFViewer from "./components/PDFViewer";
import PDFCreator from "./components/PDFCreator";
import Toolbar from "./components/Toolbar";
import "./App.css";

type AppMode = "reader" | "creator";

function App() {
  const [mode, setMode] = useState<AppMode>("creator");
  const [pdfData, setPdfData] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [zoom, setZoom] = useState(1);

  const handleFileOpen = async () => {
    try {
      const filePath = await window.electronAPI.openFileDialog();
      if (filePath) {
        const fileData = await window.electronAPI.readFile(filePath);
        setPdfData(`data:application/pdf;base64,${fileData}`);
        setCurrentPage(1);
        setMode("reader");
      }
    } catch (error) {
      console.error("Error opening file:", error);
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleZoomChange = (newZoom: number) => {
    setZoom(newZoom);
  };

  const handlePDFCreated = (pdfData: string) => {
    setPdfData(pdfData);
    setMode("reader");
  };

  const handleNewPDF = () => {
    setPdfData(null);
    setMode("creator");
  };

  return (
    <div className="app">
      <Toolbar
        onOpenFile={handleFileOpen}
        onNewPDF={handleNewPDF}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        zoom={zoom}
        onZoomChange={handleZoomChange}
        mode={mode}
        onModeChange={setMode}
      />
      <div className="pdf-container">
        {mode === "creator" ? (
          <PDFCreator onPDFCreated={handlePDFCreated} />
        ) : pdfData ? (
          <PDFViewer
            pdfData={pdfData}
            currentPage={currentPage}
            onPageChange={handlePageChange}
            onLoadSuccess={(numPages) => setTotalPages(numPages)}
            zoom={zoom}
          />
        ) : (
          <div className="welcome-screen">
            <h1>Welcome to Electron PDF Reader & Creator</h1>
            <p>
              Click "New PDF" to create a document or "Open PDF" to read an
              existing one
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

import React from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/esm/Page/TextLayer.css";

// Set up PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

interface PDFViewerProps {
  pdfData: string;
  currentPage: number;
  onPageChange: (page: number) => void;
  onLoadSuccess: (numPages: number) => void;
  zoom: number;
}

const PDFViewer: React.FC<PDFViewerProps> = ({
  pdfData,
  currentPage,
  onPageChange,
  onLoadSuccess,
  zoom,
}) => {
  const handleDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    onLoadSuccess(numPages);
  };

  const handlePageLoadSuccess = () => {
    // Page loaded successfully
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    // We'll get the total pages from the document load success
    onPageChange(currentPage + 1);
  };

  return (
    <div className="pdf-viewer">
      <Document
        file={pdfData}
        onLoadSuccess={handleDocumentLoadSuccess}
        loading={<div className="loading">Loading PDF...</div>}
        error={<div className="error">Error loading PDF</div>}
      >
        <Page
          pageNumber={currentPage}
          onLoadSuccess={handlePageLoadSuccess}
          scale={zoom}
          loading={<div className="loading">Loading page...</div>}
          error={<div className="error">Error loading page</div>}
        />
      </Document>

      <div className="page-navigation">
        <button
          onClick={handlePreviousPage}
          disabled={currentPage <= 1}
          className="nav-button"
        >
          Previous
        </button>
        <span className="page-info">Page {currentPage}</span>
        <button onClick={handleNextPage} className="nav-button">
          Next
        </button>
      </div>
    </div>
  );
};

export default PDFViewer;

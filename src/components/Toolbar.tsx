import React from "react";

interface ToolbarProps {
  onOpenFile: () => void;
  onNewPDF: () => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  zoom: number;
  onZoomChange: (zoom: number) => void;
  mode: "reader" | "creator";
  onModeChange: (mode: "reader" | "creator") => void;
}

const Toolbar: React.FC<ToolbarProps> = ({
  onOpenFile,
  onNewPDF,
  currentPage,
  totalPages,
  onPageChange,
  zoom,
  onZoomChange,
  mode,
  onModeChange,
}) => {
  const handleZoomIn = () => {
    onZoomChange(Math.min(zoom + 0.25, 3));
  };

  const handleZoomOut = () => {
    onZoomChange(Math.max(zoom - 0.25, 0.25));
  };

  const handleZoomReset = () => {
    onZoomChange(1);
  };

  const handlePageInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const page = parseInt(e.target.value);
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <button onClick={onNewPDF} className="toolbar-button">
          New PDF
        </button>
        <button onClick={onOpenFile} className="toolbar-button">
          Open PDF
        </button>
        <div className="mode-switcher">
          <button
            onClick={() => onModeChange("creator")}
            className={`mode-button ${mode === "creator" ? "active" : ""}`}
          >
            Creator
          </button>
          <button
            onClick={() => onModeChange("reader")}
            className={`mode-button ${mode === "reader" ? "active" : ""}`}
          >
            Reader
          </button>
        </div>
      </div>

      <div className="toolbar-center">
        {totalPages > 0 && (
          <div className="page-controls">
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage <= 1}
              className="toolbar-button"
            >
              ‹
            </button>
            <input
              type="number"
              min="1"
              max={totalPages}
              value={currentPage}
              onChange={handlePageInputChange}
              className="page-input"
            />
            <span className="page-separator">/</span>
            <span className="total-pages">{totalPages}</span>
            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
              className="toolbar-button"
            >
              ›
            </button>
          </div>
        )}
      </div>

      <div className="toolbar-right">
        <div className="zoom-controls">
          <button onClick={handleZoomOut} className="toolbar-button">
            Zoom Out
          </button>
          <span className="zoom-level">{Math.round(zoom * 100)}%</span>
          <button onClick={handleZoomIn} className="toolbar-button">
            Zoom In
          </button>
          <button onClick={handleZoomReset} className="toolbar-button">
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default Toolbar;

import React, { useState, useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface PDFCreatorProps {
  onPDFCreated: (pdfData: string) => void;
}

interface ContentItem {
  id: string;
  type: "text" | "image" | "table" | "header" | "paragraph";
  content: string;
  x: number;
  y: number;
  fontSize?: number;
  fontStyle?: string;
}

const PDFCreator: React.FC<PDFCreatorProps> = ({ onPDFCreated }) => {
  const [contentItems, setContentItems] = useState<ContentItem[]>([
    {
      id: "1",
      type: "header",
      content: "Sample PDF Document",
      x: 20,
      y: 20,
      fontSize: 24,
      fontStyle: "bold",
    },
    {
      id: "2",
      type: "paragraph",
      content:
        "This is a sample paragraph with dummy text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      x: 20,
      y: 50,
      fontSize: 12,
    },
    {
      id: "3",
      type: "text",
      content: "Sample Text Element",
      x: 20,
      y: 100,
      fontSize: 16,
    },
    {
      id: "4",
      type: "table",
      content:
        "Name,Age,City\nJohn Doe,30,New York\nJane Smith,25,Los Angeles\nBob Johnson,35,Chicago",
      x: 20,
      y: 150,
      fontSize: 10,
    },
  ]);

  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  const addContentItem = (type: ContentItem["type"]) => {
    const newItem: ContentItem = {
      id: Date.now().toString(),
      type,
      content:
        type === "header"
          ? "New Header"
          : type === "paragraph"
          ? "New paragraph text..."
          : type === "table"
          ? "Header1,Header2,Header3\nData1,Data2,Data3"
          : "New text content",
      x: 20,
      y: contentItems.length * 50 + 50,
      fontSize: type === "header" ? 20 : 12,
    };
    setContentItems([...contentItems, newItem]);
  };

  const updateContentItem = (id: string, updates: Partial<ContentItem>) => {
    setContentItems(
      contentItems.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      )
    );
  };

  const removeContentItem = (id: string) => {
    setContentItems(contentItems.filter((item) => item.id !== id));
  };

  const createPDF = async () => {
    if (!canvasRef.current) return;

    try {
      // Create PDF using jsPDF
      const pdf = new jsPDF();

      contentItems.forEach((item) => {
        pdf.setFontSize(item.fontSize || 12);

        if (item.fontStyle === "bold") {
          pdf.setFont(undefined, "bold");
        } else {
          pdf.setFont(undefined, "normal");
        }

        if (item.type === "table") {
          const rows = item.content.split("\n");
          const tableData = rows.map((row) => row.split(","));

          let yPos = item.y;
          tableData.forEach((row, rowIndex) => {
            row.forEach((cell, colIndex) => {
              pdf.text(cell, item.x + colIndex * 40, yPos);
            });
            yPos += 10;
          });
        } else {
          // Handle text wrapping for paragraphs
          if (item.type === "paragraph") {
            const splitText = pdf.splitTextToSize(item.content, 170);
            pdf.text(splitText, item.x, item.y);
          } else {
            pdf.text(item.content, item.x, item.y);
          }
        }
      });

      // Convert to base64
      const pdfOutput = pdf.output("datauristring");
      const base64Data = pdfOutput.split(",")[1];

      onPDFCreated(`data:application/pdf;base64,${base64Data}`);
    } catch (error) {
      console.error("Error creating PDF:", error);
    }
  };

  const savePDF = async () => {
    try {
      const filePath = await window.electronAPI.saveFileDialog();
      if (filePath) {
        const pdf = new jsPDF();

        contentItems.forEach((item) => {
          pdf.setFontSize(item.fontSize || 12);

          if (item.fontStyle === "bold") {
            pdf.setFont(undefined, "bold");
          } else {
            pdf.setFont(undefined, "normal");
          }

          if (item.type === "table") {
            const rows = item.content.split("\n");
            const tableData = rows.map((row) => row.split(","));

            let yPos = item.y;
            tableData.forEach((row, rowIndex) => {
              row.forEach((cell, colIndex) => {
                pdf.text(cell, item.x + colIndex * 40, yPos);
              });
              yPos += 10;
            });
          } else {
            if (item.type === "paragraph") {
              const splitText = pdf.splitTextToSize(item.content, 170);
              pdf.text(splitText, item.x, item.y);
            } else {
              pdf.text(item.content, item.x, item.y);
            }
          }
        });

        const pdfOutput = pdf.output("datauristring");
        const base64Data = pdfOutput.split(",")[1];

        await window.electronAPI.writeFile(filePath, base64Data);
        alert("PDF saved successfully!");
      }
    } catch (error) {
      console.error("Error saving PDF:", error);
      alert("Error saving PDF");
    }
  };

  return (
    <div className="pdf-creator">
      <div className="creator-toolbar">
        <h3>PDF Creator</h3>
        <div className="toolbar-buttons">
          <button
            onClick={() => addContentItem("header")}
            className="toolbar-button"
          >
            Add Header
          </button>
          <button
            onClick={() => addContentItem("paragraph")}
            className="toolbar-button"
          >
            Add Paragraph
          </button>
          <button
            onClick={() => addContentItem("text")}
            className="toolbar-button"
          >
            Add Text
          </button>
          <button
            onClick={() => addContentItem("table")}
            className="toolbar-button"
          >
            Add Table
          </button>
          <button onClick={createPDF} className="toolbar-button primary">
            Create PDF
          </button>
          <button onClick={savePDF} className="toolbar-button primary">
            Save PDF
          </button>
        </div>
      </div>

      <div className="creator-content">
        <div className="content-editor">
          <h4>Content Editor</h4>
          {contentItems.map((item) => (
            <div
              key={item.id}
              className={`content-item ${
                selectedItem === item.id ? "selected" : ""
              }`}
              onClick={() => setSelectedItem(item.id)}
            >
              <div className="item-header">
                <span className="item-type">{item.type}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeContentItem(item.id);
                  }}
                  className="remove-button"
                >
                  ×
                </button>
              </div>
              <textarea
                value={item.content}
                onChange={(e) =>
                  updateContentItem(item.id, { content: e.target.value })
                }
                onClick={(e) => e.stopPropagation()}
                className="content-textarea"
                rows={item.type === "paragraph" ? 3 : 1}
              />
              <div className="item-properties">
                <label>
                  X:{" "}
                  <input
                    type="number"
                    value={item.x}
                    onChange={(e) =>
                      updateContentItem(item.id, {
                        x: parseInt(e.target.value),
                      })
                    }
                    onClick={(e) => e.stopPropagation()}
                  />
                </label>
                <label>
                  Y:{" "}
                  <input
                    type="number"
                    value={item.y}
                    onChange={(e) =>
                      updateContentItem(item.id, {
                        y: parseInt(e.target.value),
                      })
                    }
                    onClick={(e) => e.stopPropagation()}
                  />
                </label>
                <label>
                  Font Size:{" "}
                  <input
                    type="number"
                    value={item.fontSize || 12}
                    onChange={(e) =>
                      updateContentItem(item.id, {
                        fontSize: parseInt(e.target.value),
                      })
                    }
                    onClick={(e) => e.stopPropagation()}
                  />
                </label>
                {item.type === "header" && (
                  <label>
                    <input
                      type="checkbox"
                      checked={item.fontStyle === "bold"}
                      onChange={(e) =>
                        updateContentItem(item.id, {
                          fontStyle: e.target.checked ? "bold" : "normal",
                        })
                      }
                      onClick={(e) => e.stopPropagation()}
                    />
                    Bold
                  </label>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="pdf-preview" ref={canvasRef}>
          <h4>PDF Preview</h4>
          <div className="preview-canvas">
            {contentItems.map((item) => (
              <div
                key={item.id}
                className={`preview-item ${item.type}`}
                style={{
                  position: "absolute",
                  left: item.x,
                  top: item.y,
                  fontSize: item.fontSize,
                  fontWeight: item.fontStyle === "bold" ? "bold" : "normal",
                }}
              >
                {item.type === "table" ? (
                  <table className="preview-table">
                    <tbody>
                      {item.content.split("\n").map((row, rowIndex) => (
                        <tr key={rowIndex}>
                          {row.split(",").map((cell, cellIndex) => (
                            <td key={cellIndex}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  item.content
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PDFCreator;

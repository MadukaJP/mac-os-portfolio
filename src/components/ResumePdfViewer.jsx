import React, { useEffect, useRef, useState } from "react";
import { Download, FileText, LoaderCircle, TriangleAlert } from "lucide-react";
import { Document, Page, pdfjs } from "react-pdf";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = pdfWorker;

export const RESUME_FILE_URL = `${import.meta.env.BASE_URL}files/MadukaJP.pdf`;

const ResumeLoadingState = ({ compact = false }) => (
  <div className={`resume-loading-state ${compact ? "compact" : ""}`}>
    <div className="resume-loading-icon-wrap">
      <LoaderCircle className="resume-loading-icon" />
    </div>
    <div className="space-y-2">
      <p className="resume-loading-title">Loading resume preview</p>
      <p className="resume-loading-copy">
        PDF.js is preparing the document so it renders smoothly.
      </p>
    </div>
    {!compact && (
      <div className="resume-loading-skeleton" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    )}
  </div>
);

const ResumeErrorState = () => (
  <div className="resume-loading-state resume-error-state">
    <div className="resume-loading-icon-wrap error">
      <TriangleAlert className="resume-error-icon" />
    </div>
    <div className="space-y-2">
      <p className="resume-loading-title">Resume preview unavailable</p>
      <p className="resume-loading-copy">
        The PDF could not be loaded in-app, but you can still download it
        directly.
      </p>
    </div>
    <a href={RESUME_FILE_URL} download className="resume-download-link">
      <Download size={16} />
      Download PDF
    </a>
  </div>
);

const ResumePdfViewer = ({ className = "", maxPageWidth = 860 }) => {
  const containerRef = useRef(null);
  const [numPages, setNumPages] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const updateWidth = () => {
      setContainerWidth(element.clientWidth);
    };

    updateWidth();

    const observer = new ResizeObserver(() => {
      updateWidth();
    });

    observer.observe(element);
    window.addEventListener("orientationchange", updateWidth);

    return () => {
      observer.disconnect();
      window.removeEventListener("orientationchange", updateWidth);
    };
  }, []);

  const pageWidth = containerWidth
    ? Math.max(260, Math.floor(Math.min(containerWidth - 24, maxPageWidth)))
    : maxPageWidth;

  return (
    <div ref={containerRef} className={`resume-viewer ${className}`.trim()}>
      <Document
        className="resume-document"
        error={<ResumeErrorState />}
        file={RESUME_FILE_URL}
        loading={<ResumeLoadingState />}
        onLoadSuccess={({ numPages: totalPages }) => setNumPages(totalPages)}
      >
        {numPages > 0
          ? Array.from({ length: numPages }, (_, index) => (
              <Page
                key={`resume-page-${index + 1}`}
                className="resume-page dark:invert"
                loading={<ResumeLoadingState compact />}
                pageNumber={index + 1}
                renderAnnotationLayer
                renderTextLayer
                width={pageWidth}
              />
            ))
          : (
            <div className="resume-empty-state" aria-hidden="true">
              <FileText size={24} />
            </div>
            )}
      </Document>
    </div>
  );
};

export default ResumePdfViewer;

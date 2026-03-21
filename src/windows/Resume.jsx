import React from "react";
import WindowWrapper from "../hoc/WindowWrapper";
import { WindowHeader } from "../components";
import { Download } from "lucide-react";
import ResumePdfViewer, {
  RESUME_FILE_URL,
} from "../components/ResumePdfViewer";

const Resume = () => {
  return (
    <>
      <div className="h-full flex flex-col">
        <WindowHeader id="window-header" target="resume">
          <h2>Resume.pdf</h2>

          <a
            href={RESUME_FILE_URL}
            download
            className="cursor-pointer"
            title="Download resume"
          >
            <Download className="icon" />
          </a>
        </WindowHeader>
        <div className="resume-window-body">
          <ResumePdfViewer maxPageWidth={820} />
        </div>
      </div>
    </>
  );
};

const ResumeWindow = WindowWrapper(Resume, "resume");

export default ResumeWindow;

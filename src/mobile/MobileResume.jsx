import React from "react";
import { Download } from "lucide-react";
import ResumePdfViewer, {
  RESUME_FILE_URL,
} from "../components/ResumePdfViewer";
import MobileWindowHeader from "../components/MobileWindowHeader";
import MobileWrapper from "../hoc/MobileWrapper";

const ID = "resume";

const Resume = () => {
  return (
    <>
      <MobileWindowHeader id={ID} title="Resume.pdf" />
      <div className="mobile-resume-shell">
        <div className="mobile-resume-actions">
          <a
            href={RESUME_FILE_URL}
            download
            className="mobile-resume-download"
            title="Download resume"
          >
            <Download size={16} />
            Download PDF
          </a>
        </div>

        <ResumePdfViewer maxPageWidth={640} />
      </div>
    </>
  );
};

const MobileResume = MobileWrapper(Resume, "mobile-resume", ID);

export default MobileResume;

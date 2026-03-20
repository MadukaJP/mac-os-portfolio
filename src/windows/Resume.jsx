import React from 'react'
import WindowWrapper from '../hoc/WindowWrapper'
import {WindowHeader} from '../components';
import {Download} from 'lucide-react';
import {pdfjs, Document, Page} from 'react-pdf';

import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url,).toString();


// pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`

const Resume = () => {
    return (<>
        <div className='max-h-screen h-full flex flex-col'>
            <WindowHeader id="window-header" target="resume">
                <h2>Resume.pdf</h2>

                <a href="files/MadukaJP.pdf" download className="cursor-pointer" title="Download resume">
                    <Download className='icon'/>
                </a>
            </WindowHeader>
            <div className='h-full overflow-y-scroll'>
                <Document file="files/MadukaJP.pdf" className="flex justify-center">
                    <Page pageNumber={1}
                        renderTextLayer
                        renderAnnotationLayer/>
                </Document>
            </div>

        </div>

    </>)
}

const ResumeWindow = WindowWrapper(Resume, 'resume');

export default ResumeWindow

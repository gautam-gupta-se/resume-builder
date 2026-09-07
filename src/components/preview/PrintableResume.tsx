import React, { forwardRef } from 'react';
import { useResumeStore } from '@/features/resume/resume.store';
import { getTemplate } from '@/templates/registry';

export const PrintableResume = forwardRef<HTMLDivElement>((_, ref) => {
    const resume = useResumeStore((state) => state.resume);
    const TemplateComponent = getTemplate(resume.settings.template);
    const isA4 = resume.settings.pageSize === 'A4';

    return (
        <div ref={ref} className="print-root">
            <style>{`
        @page {
          size: ${isA4 ? 'A4' : 'letter'};
          margin: 0;
        }
        @media print {
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
          }
          .print-root {
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          .break-inside-avoid {
            page-break-inside: avoid;
            break-inside: avoid;
          }
        }
      `}</style>
            <TemplateComponent resume={resume} />
        </div>
    );
});

PrintableResume.displayName = 'PrintableResume';
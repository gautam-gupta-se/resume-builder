import React from 'react';
import { useResumeStore } from '@/features/resume/resume.store';
import { getTemplate } from '@/templates/registry';

export const PreviewPanel: React.FC = () => {
    const resume = useResumeStore((state) => state.resume);
    const settings = resume.settings;
    const TemplateComponent = getTemplate(settings.template);

    // A4: 210mm x 297mm | Letter: 215.9mm x 279.4mm
    const isA4 = settings.pageSize === 'A4';
    const widthMm = isA4 ? 210 : 215.9;
    const minHeightMm = isA4 ? 297 : 279.4;

    return (
        <div className="flex-1 bg-slate-200/70 overflow-y-auto p-8 flex justify-center items-start">
            <div
                style={{
                    width: `${widthMm}mm`,
                    minHeight: `${minHeightMm}mm`,
                }}
                className="bg-white shadow-2xl transition-all duration-150 origin-top"
            >
                <TemplateComponent resume={resume} />
            </div>
        </div>
    );
};
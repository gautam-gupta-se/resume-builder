import React from 'react';
import { ResumeSettings } from '@/features/resume/resume.types';

interface SectionProps {
    title: string;
    settings: ResumeSettings;
    children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({ title, settings, children }) => {
    return (
        <section style={{ marginBottom: `${settings.sectionSpacing}px` }} className="break-inside-avoid">
            <h2
                style={{
                    color: settings.primaryColor,
                    borderColor: settings.primaryColor,
                }}
                className="text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2"
            >
                {title}
            </h2>
            <div>{children}</div>
        </section>
    );
};
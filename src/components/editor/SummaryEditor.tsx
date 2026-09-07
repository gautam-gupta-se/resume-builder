import React from 'react';
import { useResumeStore } from '@/features/resume/resume.store';
import { RichTextEditor } from './RichTextEditor';

export const SummaryEditor: React.FC = () => {
    const summary = useResumeStore((state) => state.resume.summary);
    const updateSummary = useResumeStore((state) => state.updateSummary);

    return (
        <div className="space-y-4">
            <div>
                <h2 className="text-xl font-bold text-slate-800">Professional Summary</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                    Write a concise 2-4 sentence summary highlighting your core expertise and achievements.
                </p>
            </div>
            <RichTextEditor
                value={summary}
                onChange={updateSummary}
                placeholder="Introduce your background and core accomplishments..."
            />
        </div>
    );
};
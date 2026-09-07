import React, { useState } from 'react';
import { useResumeStore } from '@/features/resume/resume.store';
import { validateAndMigrateResume } from '@/features/resume/resume.validation';
import { Download, Upload, X } from 'lucide-react';

export const ExportModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const resume = useResumeStore((state) => state.resume);
    const setResume = useResumeStore((state) => state.setResume);
    const [error, setError] = useState<string | null>(null);

    const handleExportJson = () => {
        const dataStr = JSON.stringify(resume, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${resume.title.toLowerCase().replace(/\s+/g, '_')}_schema_v${resume.schemaVersion}.json`;
        link.click();
        URL.revokeObjectURL(url);
    };

    const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
        setError(null);
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const rawJson = JSON.parse(event.target?.result as string);
                const validResume = validateAndMigrateResume(rawJson);
                setResume(validResume);
                onClose();
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Corrupted or unreadable JSON file.');
            }
        };
        reader.readAsText(file);
    };

    return (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h3 className="text-lg font-bold text-slate-800">Import / Export Resume</h3>
                    <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 rounded">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {error && (
                    <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-600 rounded-md">
                        {error}
                    </div>
                )}

                <div className="space-y-3">
                    <button
                        onClick={handleExportJson}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg transition text-sm"
                    >
                        <Download className="w-4 h-4" /> Export Canonical JSON
                    </button>

                    <label className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-600 font-medium rounded-lg transition text-sm cursor-pointer">
                        <Upload className="w-4 h-4" /> Import JSON Document
                        <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
                    </label>
                </div>
            </div>
        </div>
    );
};
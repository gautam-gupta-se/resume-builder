import React from 'react';
import { useResumeStore } from '@/features/resume/resume.store';
import { Undo2, Redo2, Check, RefreshCw, AlertCircle, LayoutDashboard } from 'lucide-react';

interface HeaderProps {
    onOpenDashboard: () => void;
    onOpenExport: () => void;
    onPrint: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenDashboard, onOpenExport, onPrint }) => {
    const title = useResumeStore((state) => state.resume.title);
    const updateTitle = useResumeStore((state) => state.updateTitle);
    const saveStatus = useResumeStore((state) => state.saveStatus);
    const undo = useResumeStore((state) => state.undo);
    const redo = useResumeStore((state) => state.redo);
    const canUndo = useResumeStore((state) => state.history.past.length > 0);
    const canRedo = useResumeStore((state) => state.history.future.length > 0);

    return (
        <header className="h-16 border-b border-slate-200 bg-white px-4 flex items-center justify-between select-none">
            <div className="flex items-center gap-4">
                <button
                    onClick={onOpenDashboard}
                    className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-900 border border-slate-200 px-3 py-1.5 rounded-md hover:bg-slate-50 transition"
                    aria-label="Resumes Dashboard"
                >
                    <LayoutDashboard className="w-4 h-4 text-slate-500" />
                    Dashboard
                </button>

                <input
                    type="text"
                    value={title}
                    onChange={(e) => updateTitle(e.target.value)}
                    className="text-lg font-semibold text-slate-800 border-none bg-transparent hover:bg-slate-100 focus:bg-white focus:ring-2 focus:ring-blue-500 rounded px-2 py-1 transition outline-none"
                    placeholder="Untitled Resume"
                    aria-label="Resume Title"
                />

                <div className="flex items-center gap-1.5 text-xs text-slate-500 pl-2">
                    {saveStatus === 'saved' && (
                        <span className="flex items-center gap-1 text-emerald-600">
              <Check className="w-3.5 h-3.5" /> Saved
            </span>
                    )}
                    {saveStatus === 'saving' && (
                        <span className="flex items-center gap-1 text-blue-600">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Saving...
            </span>
                    )}
                    {saveStatus === 'unsaved' && (
                        <span className="flex items-center gap-1 text-amber-600">
              <AlertCircle className="w-3.5 h-3.5" /> Unsaved changes
            </span>
                    )}
                </div>
            </div>

            <div className="flex items-center gap-2">
                <button
                    onClick={undo}
                    disabled={!canUndo}
                    aria-label="Undo"
                    className="p-2 text-slate-600 disabled:text-slate-300 hover:bg-slate-100 rounded-md transition"
                >
                    <Undo2 className="w-4 h-4" />
                </button>
                <button
                    onClick={redo}
                    disabled={!canRedo}
                    aria-label="Redo"
                    className="p-2 text-slate-600 disabled:text-slate-300 hover:bg-slate-100 rounded-md transition"
                >
                    <Redo2 className="w-4 h-4" />
                </button>

                <div className="h-4 w-px bg-slate-200 mx-1" />

                <button
                    onClick={onOpenExport}
                    className="px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-md transition"
                >
                    Import / Export
                </button>

                <button
                    onClick={onPrint}
                    className="px-4 py-1.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-sm transition"
                >
                    Download PDF
                </button>
            </div>
        </header>
    );
};
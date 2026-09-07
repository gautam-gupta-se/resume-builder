import React, { useEffect, useState } from 'react';
import { ResumeSummary } from '@/features/resume/resume.types';
import { getPersistenceService } from '@/persistence/persistence.factory';
import { useResumeStore } from '@/features/resume/resume.store';
import { createDefaultResume } from '@/features/resume/resume.defaults';
import { Plus, Trash2, FileText, X, Copy } from 'lucide-react';

export const DashboardModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const currentResume = useResumeStore((state) => state.resume);
    const setResume = useResumeStore((state) => state.setResume);
    const [list, setList] = useState<ResumeSummary[]>([]);
    const persistence = getPersistenceService();

    const reloadIndex = async () => {
        const items = await persistence.list();
        setList(items);
    };

    useEffect(() => {
        reloadIndex();
    }, []);

    const handleCreate = async () => {
        const fresh = createDefaultResume();
        await persistence.save(fresh);
        setResume(fresh);
        onClose();
    };

    const handleSelect = async (id: string) => {
        const loaded = await persistence.load(id);
        if (loaded) {
            setResume(loaded);
            onClose();
        }
    };

    const handleDuplicate = async (id: string) => {
        const source = await persistence.load(id);
        if (!source) return;
        const duplicated = {
            ...source,
            id: crypto.randomUUID(),
            title: `${source.title} (Copy)`,
            metadata: {
                ...source.metadata,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            },
        };
        await persistence.save(duplicated);
        reloadIndex();
    };

    const handleDelete = async (id: string) => {
        if (confirm('Delete this resume permanently?')) {
            await persistence.delete(id);
            reloadIndex();
        }
    };

    return (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                        <h3 className="text-lg font-bold text-slate-800">Your Resumes</h3>
                        <p className="text-xs text-slate-500">Manage multiple resumes client-side.</p>
                    </div>
                    <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 rounded">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="max-h-[350px] overflow-y-auto space-y-2">
                    {list.map((item) => (
                        <div
                            key={item.id}
                            className={`flex items-center justify-between p-3 border rounded-lg transition ${
                                item.id === currentResume.id
                                    ? 'border-blue-500 bg-blue-50/40'
                                    : 'border-slate-200 hover:bg-slate-50'
                            }`}
                        >
                            <button
                                onClick={() => handleSelect(item.id)}
                                className="flex items-center gap-3 text-left flex-1"
                            >
                                <FileText className="w-5 h-5 text-slate-400" />
                                <div>
                                    <h4 className="text-sm font-semibold text-slate-800">{item.title}</h4>
                                    <span className="text-[11px] text-slate-400">
                    Updated {new Date(item.updatedAt).toLocaleDateString()}
                  </span>
                                </div>
                            </button>

                            <div className="flex items-center gap-1">
                                <button
                                    onClick={() => handleDuplicate(item.id)}
                                    className="p-1.5 text-slate-400 hover:text-slate-700 rounded transition"
                                    aria-label="Duplicate"
                                >
                                    <Copy className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => handleDelete(item.id)}
                                    className="p-1.5 text-slate-400 hover:text-red-600 rounded transition"
                                    aria-label="Delete"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="pt-2 border-t border-slate-100 flex justify-end">
                    <button
                        onClick={handleCreate}
                        className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg shadow-sm transition"
                    >
                        <Plus className="w-4 h-4" /> Create New Resume
                    </button>
                </div>
            </div>
        </div>
    );
};
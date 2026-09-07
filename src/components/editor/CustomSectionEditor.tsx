import React from 'react';
import { useResumeStore } from '@/features/resume/resume.store';
import { Plus, Trash2 } from 'lucide-react';
import { RichTextEditor } from './RichTextEditor';

interface CustomSectionEditorProps {
    blockId: string;
}

export const CustomSectionEditor: React.FC<CustomSectionEditorProps> = ({ blockId }) => {
    const customSection = useResumeStore((state) =>
        state.resume.customSections.find((s) => s.blockId === blockId)
    );
    const updateCustomSection = useResumeStore((state) => state.updateCustomSection);
    const deleteCustomSection = useResumeStore((state) => state.deleteCustomSection);

    if (!customSection) return null;

    const handleAddItem = () => {
        updateCustomSection(customSection.id, {
            items: [
                ...customSection.items,
                {
                    id: crypto.randomUUID(),
                    title: '',
                    subtitle: '',
                    date: '',
                    content: null,
                },
            ],
        });
    };

    const handleUpdateItem = (itemId: string, data: Partial<(typeof customSection.items)[number]>) => {
        updateCustomSection(customSection.id, {
            items: customSection.items.map((item) => (item.id === itemId ? { ...item, ...data } : item)),
        });
    };

    const handleDeleteItem = (itemId: string) => {
        updateCustomSection(customSection.id, {
            items: customSection.items.filter((item) => item.id !== itemId),
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex-1 mr-4">
                    <input
                        type="text"
                        value={customSection.title}
                        onChange={(e) => updateCustomSection(customSection.id, { title: e.target.value })}
                        className="text-xl font-bold text-slate-800 border-none bg-transparent hover:bg-slate-100 focus:bg-white focus:ring-1 focus:ring-blue-500 rounded px-2 py-1 outline-none w-full"
                        placeholder="Custom Section Title"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={handleAddItem}
                        className="flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 text-xs font-semibold transition"
                    >
                        <Plus className="w-3.5 h-3.5" /> Add Entry
                    </button>
                    <button
                        onClick={() => deleteCustomSection(customSection.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 transition"
                        aria-label="Delete Section"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="space-y-4">
                {customSection.items.map((item, idx) => (
                    <div key={item.id} className="p-4 border border-slate-200 rounded-lg bg-white space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Item #{idx + 1}
              </span>
                            <button
                                onClick={() => handleDeleteItem(item.id)}
                                className="text-slate-400 hover:text-red-600 transition p-1"
                                aria-label="Remove item"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Title</label>
                                <input
                                    type="text"
                                    value={item.title}
                                    onChange={(e) => handleUpdateItem(item.id, { title: e.target.value })}
                                    placeholder="Primary Title"
                                    className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Subtitle</label>
                                <input
                                    type="text"
                                    value={item.subtitle || ''}
                                    onChange={(e) => handleUpdateItem(item.id, { subtitle: e.target.value })}
                                    placeholder="Secondary Context"
                                    className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Date / Period</label>
                                <input
                                    type="text"
                                    value={item.date || ''}
                                    onChange={(e) => handleUpdateItem(item.id, { date: e.target.value })}
                                    placeholder="2022 - 2024"
                                    className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-600 mb-1">Description</label>
                            <RichTextEditor
                                value={item.content}
                                onChange={(content) => handleUpdateItem(item.id, { content })}
                                placeholder="Details..."
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
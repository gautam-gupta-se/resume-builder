import React from 'react';
import { useResumeStore } from '@/features/resume/resume.store';
import { Plus, Trash2 } from 'lucide-react';
import { RichTextEditor } from './RichTextEditor';

export const EducationEditor: React.FC = () => {
    const education = useResumeStore((state) => state.resume.education);
    const addEducation = useResumeStore((state) => state.addEducation);
    const updateEducation = useResumeStore((state) => state.updateEducation);
    const deleteEducation = useResumeStore((state) => state.deleteEducation);

    const handleAddNew = () => {
        addEducation({
            institution: '',
            degree: '',
            field: '',
            startDate: '',
            endDate: '',
            description: null,
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold text-slate-800">Education</h2>
                    <p className="text-xs text-slate-500 mt-0.5">Degrees, academic achievements, and universities.</p>
                </div>
                <button
                    onClick={handleAddNew}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 text-xs font-semibold transition"
                >
                    <Plus className="w-3.5 h-3.5" /> Add Degree
                </button>
            </div>

            <div className="space-y-4">
                {education.map((edu, idx) => (
                    <div key={edu.id} className="p-4 border border-slate-200 rounded-lg bg-white space-y-4">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Degree #{idx + 1}
              </span>
                            <button
                                onClick={() => deleteEducation(edu.id)}
                                className="text-slate-400 hover:text-red-600 transition p-1"
                                aria-label="Remove education"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Institution</label>
                                <input
                                    type="text"
                                    value={edu.institution}
                                    onChange={(e) => updateEducation(edu.id, { institution: e.target.value })}
                                    placeholder="MIT"
                                    className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Degree</label>
                                <input
                                    type="text"
                                    value={edu.degree}
                                    onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                                    placeholder="B.S., M.S., etc."
                                    className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Field of Study</label>
                                <input
                                    type="text"
                                    value={edu.field}
                                    onChange={(e) => updateEducation(edu.id, { field: e.target.value })}
                                    placeholder="Computer Science"
                                    className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 mb-1">Start Date</label>
                                    <input
                                        type="month"
                                        value={edu.startDate}
                                        onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
                                        className="w-full px-2 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 mb-1">End Date</label>
                                    <input
                                        type="month"
                                        value={edu.endDate}
                                        onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                                        className="w-full px-2 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-600 mb-1">Highlights / Honors (Optional)</label>
                            <RichTextEditor
                                value={edu.description}
                                onChange={(content) => updateEducation(edu.id, { description: content })}
                                placeholder="Honors, thesis topic, relevant coursework..."
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
import React from 'react';
import { useResumeStore } from '@/features/resume/resume.store';
import { RichTextEditor } from './RichTextEditor';
import { Plus, Trash2 } from 'lucide-react';

export const ExperienceEditor: React.FC = () => {
    const experiences = useResumeStore((state) => state.resume.experience);
    const addExperience = useResumeStore((state) => state.addExperience);
    const updateExperience = useResumeStore((state) => state.updateExperience);
    const deleteExperience = useResumeStore((state) => state.deleteExperience);

    const handleAddNew = () => {
        addExperience({
            company: '',
            position: '',
            location: '',
            startDate: '',
            endDate: '',
            current: false,
            description: null,
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold text-slate-800">Work Experience</h2>
                    <p className="text-xs text-slate-500 mt-0.5">List your relevant career experience.</p>
                </div>
                <button
                    onClick={handleAddNew}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 text-xs font-semibold transition"
                >
                    <Plus className="w-3.5 h-3.5" /> Add Job
                </button>
            </div>

            <div className="space-y-4">
                {experiences.map((exp, idx) => (
                    <div key={exp.id} className="p-4 border border-slate-200 rounded-lg bg-white space-y-4 relative group">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Position #{idx + 1}
              </span>
                            <button
                                onClick={() => deleteExperience(exp.id)}
                                className="text-slate-400 hover:text-red-600 transition p-1"
                                aria-label="Remove job"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Company</label>
                                <input
                                    type="text"
                                    value={exp.company}
                                    onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                                    placeholder="Acme Corp"
                                    className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Position / Title</label>
                                <input
                                    type="text"
                                    value={exp.position}
                                    onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                                    placeholder="Senior Software Engineer"
                                    className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Location</label>
                                <input
                                    type="text"
                                    value={exp.location}
                                    onChange={(e) => updateExperience(exp.id, { location: e.target.value })}
                                    placeholder="New York, NY (or Remote)"
                                    className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 mb-1">Start Date</label>
                                    <input
                                        type="month"
                                        value={exp.startDate}
                                        onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                                        className="w-full px-2 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 mb-1">End Date</label>
                                    <input
                                        type="month"
                                        value={exp.endDate}
                                        disabled={exp.current}
                                        onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                                        className="w-full px-2 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:bg-slate-100 disabled:text-slate-400"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id={`current-${exp.id}`}
                                checked={exp.current}
                                onChange={(e) =>
                                    updateExperience(exp.id, {
                                        current: e.target.checked,
                                        endDate: e.target.checked ? '' : exp.endDate,
                                    })
                                }
                                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                            />
                            <label htmlFor={`current-${exp.id}`} className="text-xs text-slate-700 font-medium select-none">
                                I currently work here
                            </label>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-600 mb-1">Key Responsibilities & Achievements</label>
                            <RichTextEditor
                                value={exp.description}
                                onChange={(content) => updateExperience(exp.id, { description: content })}
                                placeholder="Detail quantifiable achievements, tech stacks, and team contributions..."
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
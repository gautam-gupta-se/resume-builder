import React from 'react';
import { useResumeStore } from '@/features/resume/resume.store';
import { Plus, Trash2 } from 'lucide-react';
import { RichTextEditor } from './RichTextEditor';

export const AchievementsEditor: React.FC = () => {
    const achievements = useResumeStore((state) => state.resume.achievements);
    const addAchievement = useResumeStore((state) => state.addAchievement);
    const updateAchievement = useResumeStore((state) => state.updateAchievement);
    const deleteAchievement = useResumeStore((state) => state.deleteAchievement);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold text-slate-800">Key Achievements</h2>
                    <p className="text-xs text-slate-500 mt-0.5">Awards, speaking engagements, and major wins.</p>
                </div>
                <button
                    onClick={() =>
                        addAchievement({
                            title: '',
                            date: '',
                            description: null,
                        })
                    }
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 text-xs font-semibold transition"
                >
                    <Plus className="w-3.5 h-3.5" /> Add Achievement
                </button>
            </div>

            <div className="space-y-4">
                {achievements.map((ach, idx) => (
                    <div key={ach.id} className="p-4 border border-slate-200 rounded-lg bg-white space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Achievement #{idx + 1}
              </span>
                            <button
                                onClick={() => deleteAchievement(ach.id)}
                                className="text-slate-400 hover:text-red-600 transition p-1"
                                aria-label="Remove achievement"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div className="md:col-span-2">
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Title / Recognition</label>
                                <input
                                    type="text"
                                    value={ach.title}
                                    onChange={(e) => updateAchievement(ach.id, { title: e.target.value })}
                                    placeholder="Winner, Global Hackathon 2024"
                                    className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Date</label>
                                <input
                                    type="month"
                                    value={ach.date}
                                    onChange={(e) => updateAchievement(ach.id, { date: e.target.value })}
                                    className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-600 mb-1">Description (Optional)</label>
                            <RichTextEditor
                                value={ach.description}
                                onChange={(content) => updateAchievement(ach.id, { description: content })}
                                placeholder="Give context or specific metrics..."
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
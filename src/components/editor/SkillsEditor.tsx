import React from 'react';
import { useResumeStore } from '@/features/resume/resume.store';
import { Plus, Trash2, X } from 'lucide-react';

export const SkillsEditor: React.FC = () => {
    const skills = useResumeStore((state) => state.resume.skills);
    const addSkillCategory = useResumeStore((state) => state.addSkillCategory);
    const updateSkillCategory = useResumeStore((state) => state.updateSkillCategory);
    const deleteSkillCategory = useResumeStore((state) => state.deleteSkillCategory);

    const handleAddCategory = () => {
        addSkillCategory({
            name: 'Technical Skills',
            skills: [],
        });
    };

    const handleAddSkillToCategory = (catId: string, name: string) => {
        if (!name.trim()) return;
        const cat = skills.find((c) => c.id === catId);
        if (!cat) return;
        updateSkillCategory(catId, {
            skills: [...cat.skills, { id: crypto.randomUUID(), name: name.trim() }],
        });
    };

    const handleRemoveSkill = (catId: string, skillId: string) => {
        const cat = skills.find((c) => c.id === catId);
        if (!cat) return;
        updateSkillCategory(catId, {
            skills: cat.skills.filter((s) => s.id !== skillId),
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold text-slate-800">Skills & Competencies</h2>
                    <p className="text-xs text-slate-500 mt-0.5">Group skills by domain (e.g. Languages, Frameworks).</p>
                </div>
                <button
                    onClick={handleAddCategory}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 text-xs font-semibold transition"
                >
                    <Plus className="w-3.5 h-3.5" /> Add Category
                </button>
            </div>

            <div className="space-y-4">
                {skills.map((category) => (
                    <div key={category.id} className="p-4 border border-slate-200 rounded-lg bg-white space-y-3">
                        <div className="flex items-center justify-between gap-3">
                            <input
                                type="text"
                                value={category.name}
                                onChange={(e) => updateSkillCategory(category.id, { name: e.target.value })}
                                className="text-sm font-bold text-slate-700 border-none bg-transparent hover:bg-slate-100 focus:bg-white focus:ring-1 focus:ring-blue-500 rounded px-2 py-1 outline-none flex-1"
                                placeholder="Category Name..."
                            />
                            <button
                                onClick={() => deleteSkillCategory(category.id)}
                                className="text-slate-400 hover:text-red-600 transition p-1"
                                aria-label="Remove category"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="flex flex-wrap gap-1.5 items-center">
                            {category.skills.map((skill) => (
                                <span
                                    key={skill.id}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 text-slate-800 text-xs font-medium rounded-md border border-slate-200"
                                >
                  {skill.name}
                                    <button
                                        onClick={() => handleRemoveSkill(category.id, skill.id)}
                                        className="text-slate-400 hover:text-slate-700 ml-0.5"
                                        aria-label={`Remove ${skill.name}`}
                                    >
                    <X className="w-3 h-3" />
                  </button>
                </span>
                            ))}

                            <input
                                type="text"
                                placeholder="+ Add skill (hit Enter)"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        handleAddSkillToCategory(category.id, e.currentTarget.value);
                                        e.currentTarget.value = '';
                                    }
                                }}
                                className="px-2.5 py-1 text-xs border border-dashed border-slate-300 rounded-md focus:border-solid focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none w-36"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
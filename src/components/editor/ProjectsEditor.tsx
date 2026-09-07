import React from 'react';
import { useResumeStore } from '@/features/resume/resume.store';
import { Plus, Trash2 } from 'lucide-react';
import { RichTextEditor } from './RichTextEditor';

export const ProjectsEditor: React.FC = () => {
    const projects = useResumeStore((state) => state.resume.projects);
    const addProject = useResumeStore((state) => state.addProject);
    const updateProject = useResumeStore((state) => state.updateProject);
    const deleteProject = useResumeStore((state) => state.deleteProject);

    const handleAddNew = () => {
        addProject({
            name: '',
            technologies: [],
            url: '',
            description: null,
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold text-slate-800">Projects</h2>
                    <p className="text-xs text-slate-500 mt-0.5">Showcase open source work, apps, and portfolios.</p>
                </div>
                <button
                    onClick={handleAddNew}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 text-xs font-semibold transition"
                >
                    <Plus className="w-3.5 h-3.5" /> Add Project
                </button>
            </div>

            <div className="space-y-4">
                {projects.map((project, idx) => (
                    <div key={project.id} className="p-4 border border-slate-200 rounded-lg bg-white space-y-4">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Project #{idx + 1}
              </span>
                            <button
                                onClick={() => deleteProject(project.id)}
                                className="text-slate-400 hover:text-red-600 transition p-1"
                                aria-label="Remove project"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Project Name</label>
                                <input
                                    type="text"
                                    value={project.name}
                                    onChange={(e) => updateProject(project.id, { name: e.target.value })}
                                    placeholder="Design System Architecture"
                                    className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Live URL / Repo</label>
                                <input
                                    type="url"
                                    value={project.url}
                                    onChange={(e) => updateProject(project.id, { url: e.target.value })}
                                    placeholder="https://github.com/..."
                                    className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-600 mb-1">
                                Technologies Used (comma separated)
                            </label>
                            <input
                                type="text"
                                value={project.technologies.join(', ')}
                                onChange={(e) =>
                                    updateProject(project.id, {
                                        technologies: e.target.value
                                            .split(',')
                                            .map((t) => t.trim())
                                            .filter(Boolean),
                                    })
                                }
                                placeholder="React, TypeScript, Tailwind, GraphQL"
                                className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-600 mb-1">Project Overview</label>
                            <RichTextEditor
                                value={project.description}
                                onChange={(content) => updateProject(project.id, { description: content })}
                                placeholder="Explain the scope, architecture, and impact of this project..."
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
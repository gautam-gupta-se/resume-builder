import React from 'react';
import { useResumeStore } from '@/features/resume/resume.store';
import { FontFamily, PageSize, TemplateId } from '@/features/resume/resume.types';
import { TEMPLATE_REGISTRY } from '@/templates/registry';
import { Layout } from 'lucide-react';

export const DesignPanel: React.FC = () => {
    const settings = useResumeStore((state) => state.resume.settings);
    const updateSettings = useResumeStore((state) => state.updateSettings);

    return (
        <div className="p-6 space-y-6 max-w-xl mx-auto select-none">
            <div>
                <h2 className="text-xl font-bold text-slate-800">Appearance & Design</h2>
                <p className="text-xs text-slate-500 mt-0.5">Customize template styles, typography, and colors.</p>
            </div>

            {/* Template Selector */}
            <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-600">Resume Template</label>
                <div className="grid grid-cols-2 gap-3">
                    {(Object.keys(TEMPLATE_REGISTRY) as TemplateId[]).map((key) => {
                        const template = TEMPLATE_REGISTRY[key];
                        const isSelected = settings.template === key;
                        return (
                            <button
                                key={key}
                                type="button"
                                onClick={() => updateSettings({ template: key })}
                                className={`p-3 text-left rounded-lg border-2 transition ${
                                    isSelected
                                        ? 'border-blue-600 bg-blue-50/50 shadow-sm'
                                        : 'border-slate-200 hover:border-slate-300 bg-white'
                                }`}
                            >
                                <div className="flex items-center gap-2 mb-1">
                                    <Layout className={`w-4 h-4 ${isSelected ? 'text-blue-600' : 'text-slate-400'}`} />
                                    <span className={`text-sm font-bold ${isSelected ? 'text-blue-900' : 'text-slate-800'}`}>
                    {template.name}
                  </span>
                                </div>
                                <p className="text-[11px] text-slate-500 leading-snug">{template.thumbnail}</p>
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="h-px bg-slate-200" />

            {/* Page Format & Typography */}
            <div className="space-y-4">
                <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Page Format</label>
                    <div className="grid grid-cols-2 gap-2">
                        {(['A4', 'Letter'] as PageSize[]).map((size) => (
                            <button
                                key={size}
                                type="button"
                                onClick={() => updateSettings({ pageSize: size })}
                                className={`py-1.5 px-3 text-sm rounded border font-medium transition ${
                                    settings.pageSize === size
                                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                                        : 'border-slate-300 hover:bg-slate-50 text-slate-700'
                                }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Font Family</label>
                    <select
                        value={settings.fontFamily}
                        onChange={(e) => updateSettings({ fontFamily: e.target.value as FontFamily })}
                        className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                        <option value="Inter">Modern Sans (Inter)</option>
                        <option value="Merriweather">Editorial Serif (Merriweather)</option>
                        <option value="JetBrains Mono">Monospace (JetBrains Mono)</option>
                    </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Accent Color</label>
                        <div className="flex items-center gap-2">
                            <input
                                type="color"
                                value={settings.primaryColor}
                                onChange={(e) => updateSettings({ primaryColor: e.target.value })}
                                className="w-8 h-8 rounded border border-slate-300 cursor-pointer p-0.5"
                            />
                            <span className="text-xs font-mono text-slate-600 uppercase">{settings.primaryColor}</span>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Text Color</label>
                        <div className="flex items-center gap-2">
                            <input
                                type="color"
                                value={settings.textColor}
                                onChange={(e) => updateSettings({ textColor: e.target.value })}
                                className="w-8 h-8 rounded border border-slate-300 cursor-pointer p-0.5"
                            />
                            <span className="text-xs font-mono text-slate-600 uppercase">{settings.textColor}</span>
                        </div>
                    </div>
                </div>

                <div className="space-y-3 pt-2">
                    <div>
                        <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                            <span>Page Margins</span>
                            <span>{settings.margins} mm</span>
                        </div>
                        <input
                            type="range"
                            min="8"
                            max="30"
                            value={settings.margins}
                            onChange={(e) => updateSettings({ margins: Number(e.target.value) })}
                            className="w-full accent-blue-600"
                        />
                    </div>

                    <div>
                        <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                            <span>Body Font Size</span>
                            <span>{settings.bodyFontSize} px</span>
                        </div>
                        <input
                            type="range"
                            min="10"
                            max="16"
                            value={settings.bodyFontSize}
                            onChange={(e) => updateSettings({ bodyFontSize: Number(e.target.value) })}
                            className="w-full accent-blue-600"
                        />
                    </div>

                    <div>
                        <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                            <span>Heading Font Size</span>
                            <span>{settings.headingFontSize} px</span>
                        </div>
                        <input
                            type="range"
                            min="16"
                            max="28"
                            value={settings.headingFontSize}
                            onChange={(e) => updateSettings({ headingFontSize: Number(e.target.value) })}
                            className="w-full accent-blue-600"
                        />
                    </div>

                    <div>
                        <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                            <span>Section Spacing</span>
                            <span>{settings.sectionSpacing} px</span>
                        </div>
                        <input
                            type="range"
                            min="8"
                            max="32"
                            value={settings.sectionSpacing}
                            onChange={(e) => updateSettings({ sectionSpacing: Number(e.target.value) })}
                            className="w-full accent-blue-600"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
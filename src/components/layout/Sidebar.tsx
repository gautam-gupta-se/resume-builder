import React from 'react';
import { useResumeStore } from '@/features/resume/resume.store';
import { ResumeBlockType } from '@/features/resume/resume.types';
import {
    User,
    FileText,
    Briefcase,
    GraduationCap,
    Wrench,
    FolderGit2,
    Award,
    Trophy,
    PlusCircle,
    Eye,
    EyeOff,
    Palette
} from 'lucide-react';
import { cn } from '@/utils/cn';

interface SidebarProps {
    activeSection: string;
    onSelectSection: (section: string) => void;
    isDesignActive: boolean;
    onToggleDesign: () => void;
}

const SECTION_ICONS: Record<ResumeBlockType, React.ElementType> = {
    header: User,
    summary: FileText,
    experience: Briefcase,
    education: GraduationCap,
    skills: Wrench,
    projects: FolderGit2,
    certifications: Award,
    achievements: Trophy,
    custom: PlusCircle,
};

export const Sidebar: React.FC<SidebarProps> = ({
                                                    activeSection,
                                                    onSelectSection,
                                                    isDesignActive,
                                                    onToggleDesign,
                                                }) => {
    const blocks = useResumeStore((state) => state.resume.blocks);
    const toggleBlockVisibility = useResumeStore((state) => state.toggleBlockVisibility);
    const addCustomSection = useResumeStore((state) => state.addCustomSection);

    const sortedBlocks = [...blocks].sort((a, b) => a.order - b.order);

    return (
        <aside className="w-64 border-r border-slate-200 bg-slate-50 flex flex-col h-full select-none">
            <div className="p-3">
                <button
                    onClick={onToggleDesign}
                    className={cn(
                        'w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition',
                        isDesignActive
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'text-slate-700 hover:bg-slate-200/60'
                    )}
                >
                    <Palette className="w-4 h-4" />
                    Appearance & Design
                </button>
            </div>

            <div className="px-3 pb-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Resume Sections
            </div>

            <nav className="flex-1 overflow-y-auto px-2 space-y-1">
                {sortedBlocks.map((block) => {
                    const Icon = SECTION_ICONS[block.type] || FileText;
                    const isSelected = !isDesignActive && activeSection === block.id;

                    return (
                        <div
                            key={block.id}
                            className={cn(
                                'group flex items-center justify-between px-2.5 py-2 rounded-md text-sm transition',
                                isSelected
                                    ? 'bg-white text-blue-600 font-medium shadow-sm border border-slate-200/80'
                                    : 'text-slate-600 hover:bg-slate-200/50'
                            )}
                        >
                            <button
                                onClick={() => onSelectSection(block.id)}
                                className="flex items-center gap-2.5 flex-1 text-left truncate"
                            >
                                <Icon className={cn('w-4 h-4 shrink-0', isSelected ? 'text-blue-600' : 'text-slate-400')} />
                                <span className="truncate">{block.title}</span>
                            </button>

                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    toggleBlockVisibility(block.id);
                                }}
                                className={cn(
                                    'p-1 text-slate-400 hover:text-slate-600 rounded transition',
                                    !block.visible && 'text-slate-300'
                                )}
                                aria-label={block.visible ? 'Hide section' : 'Show section'}
                            >
                                {block.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5 text-amber-500" />}
                            </button>
                        </div>
                    );
                })}
            </nav>

            <div className="p-3 border-t border-slate-200">
                <button
                    onClick={() => {
                        const title = prompt('Enter Custom Section Title:');
                        if (title && title.trim()) {
                            addCustomSection(title.trim());
                        }
                    }}
                    className="w-full flex items-center justify-center gap-2 px-3 py-2 border border-dashed border-slate-300 rounded-md text-sm font-medium text-slate-600 hover:border-slate-400 hover:text-slate-800 transition"
                >
                    <PlusCircle className="w-4 h-4" />
                    Add Custom Section
                </button>
            </div>
        </aside>
    );
};
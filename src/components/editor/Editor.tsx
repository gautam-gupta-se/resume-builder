import React from 'react';
import { useResumeStore } from '@/features/resume/resume.store';
import { ProfileEditor } from './ProfileEditor';
import { SummaryEditor } from './SummaryEditor';
import { ExperienceEditor } from './ExperienceEditor';
import { EducationEditor } from './EducationEditor';
import { SkillsEditor } from './SkillsEditor';
import { ProjectsEditor } from './ProjectsEditor';
import { CertificationsEditor } from './CertificationsEditor';
import { AchievementsEditor } from './AchievementsEditor';
import { CustomSectionEditor } from './CustomSectionEditor';
import { BlockOrderManager } from './BlockOrderManager';

interface EditorProps {
    activeSectionId: string;
}

export const Editor: React.FC<EditorProps> = ({ activeSectionId }) => {
    const blocks = useResumeStore((state) => state.resume.blocks);
    const activeBlock = blocks.find((b) => b.id === activeSectionId);

    if (!activeBlock) {
        return (
            <div className="p-8 space-y-6 max-w-3xl mx-auto">
                <h2 className="text-xl font-bold text-slate-800">Section Hierarchy & Order</h2>
                <p className="text-sm text-slate-500">
                    Drag sections to reorder how they display on your printable resume.
                </p>
                <BlockOrderManager />
            </div>
        );
    }

    return (
        <div className="p-8 max-w-3xl mx-auto">
            {activeBlock.type === 'header' && <ProfileEditor />}
            {activeBlock.type === 'summary' && <SummaryEditor />}
            {activeBlock.type === 'experience' && <ExperienceEditor />}
            {activeBlock.type === 'education' && <EducationEditor />}
            {activeBlock.type === 'skills' && <SkillsEditor />}
            {activeBlock.type === 'projects' && <ProjectsEditor />}
            {activeBlock.type === 'certifications' && <CertificationsEditor />}
            {activeBlock.type === 'achievements' && <AchievementsEditor />}
            {activeBlock.type === 'custom' && <CustomSectionEditor blockId={activeBlock.id} />}
        </div>
    );
};
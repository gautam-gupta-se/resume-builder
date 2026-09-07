import React from 'react';
import { Resume } from '@/features/resume/resume.types';
import { ResumeHeader } from '../components/ResumeHeader';
import { Section } from '../components/Section';
import { RichTextRenderer } from '../components/RichTextRenderer';
import { ExperienceItemView } from '../components/ExperienceItemView';
import { EducationItemView } from '../components/EducationItemView';
import { SkillListView } from '../components/SkillListView';
import { ProjectItemView } from '../components/ProjectItemView';

interface ModernTemplateProps {
    resume: Resume;
}

export const ModernTemplate: React.FC<ModernTemplateProps> = ({ resume }) => {
    const { blocks, settings, profile, summary, experience, education, skills, projects, certifications, achievements, customSections } = resume;

    const sortedBlocks = [...blocks]
        .filter((b) => b.visible)
        .sort((a, b) => a.order - b.order);

    const containerStyle: React.CSSProperties = {
        fontFamily: settings.fontFamily,
        fontSize: `${settings.bodyFontSize}px`,
        lineHeight: settings.lineHeight,
        color: settings.textColor,
        backgroundColor: settings.backgroundColor,
        padding: `${settings.margins}mm`,
    };

    return (
        <div style={containerStyle} className="w-full h-full min-h-full">
            {sortedBlocks.map((block) => {
                switch (block.type) {
                    case 'header':
                        return (
                            <ResumeHeader
                                key={block.id}
                                profile={profile}
                                primaryColor={settings.primaryColor}
                                headingFontSize={settings.headingFontSize}
                            />
                        );

                    case 'summary':
                        if (!summary) return null;
                        return (
                            <Section key={block.id} title={block.title} settings={settings}>
                                <RichTextRenderer content={summary} />
                            </Section>
                        );

                    case 'experience':
                        if (experience.length === 0) return null;
                        return (
                            <Section key={block.id} title={block.title} settings={settings}>
                                <div className="space-y-4">
                                    {experience.map((exp) => (
                                        <ExperienceItemView key={exp.id} item={exp} />
                                    ))}
                                </div>
                            </Section>
                        );

                    case 'education':
                        if (education.length === 0) return null;
                        return (
                            <Section key={block.id} title={block.title} settings={settings}>
                                <div className="space-y-3">
                                    {education.map((edu) => (
                                        <EducationItemView key={edu.id} item={edu} />
                                    ))}
                                </div>
                            </Section>
                        );

                    case 'skills':
                        if (skills.length === 0) return null;
                        return (
                            <Section key={block.id} title={block.title} settings={settings}>
                                <SkillListView categories={skills} primaryColor={settings.primaryColor} />
                            </Section>
                        );

                    case 'projects':
                        if (projects.length === 0) return null;
                        return (
                            <Section key={block.id} title={block.title} settings={settings}>
                                <div className="space-y-4">
                                    {projects.map((proj) => (
                                        <ProjectItemView key={proj.id} item={proj} primaryColor={settings.primaryColor} />
                                    ))}
                                </div>
                            </Section>
                        );

                    case 'certifications':
                        if (certifications.length === 0) return null;
                        return (
                            <Section key={block.id} title={block.title} settings={settings}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                    {certifications.map((cert) => (
                                        <div key={cert.id} className="text-sm">
                                            <div className="font-semibold text-slate-800">{cert.name}</div>
                                            <div className="text-xs text-slate-500">
                                                {cert.issuer} {cert.issueDate && `• ${cert.issueDate}`}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Section>
                        );

                    case 'achievements':
                        if (achievements.length === 0) return null;
                        return (
                            <Section key={block.id} title={block.title} settings={settings}>
                                <div className="space-y-2">
                                    {achievements.map((ach) => (
                                        <div key={ach.id} className="text-sm">
                                            <div className="flex justify-between items-baseline">
                                                <span className="font-semibold text-slate-800">{ach.title}</span>
                                                {ach.date && <span className="text-xs text-slate-500">{ach.date}</span>}
                                            </div>
                                            {ach.description && <RichTextRenderer content={ach.description} />}
                                        </div>
                                    ))}
                                </div>
                            </Section>
                        );

                    case 'custom': {
                        const sectionData = customSections.find((s) => s.blockId === block.id);
                        if (!sectionData || sectionData.items.length === 0) return null;
                        return (
                            <Section key={block.id} title={sectionData.title} settings={settings}>
                                <div className="space-y-3">
                                    {sectionData.items.map((item) => (
                                        <div key={item.id} className="space-y-1">
                                            <div className="flex justify-between items-baseline">
                                                <span className="font-semibold text-slate-800">{item.title}</span>
                                                {item.date && <span className="text-xs text-slate-500">{item.date}</span>}
                                            </div>
                                            {item.subtitle && <div className="text-xs text-slate-600 italic">{item.subtitle}</div>}
                                            {item.content && <RichTextRenderer content={item.content} />}
                                        </div>
                                    ))}
                                </div>
                            </Section>
                        );
                    }

                    default:
                        return null;
                }
            })}
        </div>
    );
};
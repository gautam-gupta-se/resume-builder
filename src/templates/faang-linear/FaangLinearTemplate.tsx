import React from 'react';
import { Resume } from '@/features/resume/resume.types';
import { RichTextRenderer } from '../components/RichTextRenderer';
import { ExternalLink } from 'lucide-react';

interface FaangLinearTemplateProps {
    resume: Resume;
}

export const FaangLinearTemplate: React.FC<FaangLinearTemplateProps> = ({ resume }) => {
    const {
        profile,
        summary,
        experience,
        education,
        skills,
        projects,
        certifications,
        achievements,
        customSections,
        blocks,
        settings,
    } = resume;

    const containerStyle: React.CSSProperties = {
        fontFamily: settings.fontFamily || 'Inter',
        fontSize: `${settings.bodyFontSize}px`,
        lineHeight: settings.lineHeight,
        color: settings.textColor || '#111827',
        backgroundColor: settings.backgroundColor || '#ffffff',
        padding: `${settings.margins}mm`,
    };

    const accentColor = settings.primaryColor || '#000000';

    const sortedBlocks = [...blocks]
        .filter((b) => b.visible)
        .sort((a, b) => a.order - b.order);

    return (
        <div style={containerStyle} className="w-full h-full min-h-full flex flex-col box-border font-sans">
            {/* Centered Minimalist Header */}
            <header className="text-center pb-3 mb-3 border-b border-slate-300">
                <h1
                    style={{ fontSize: `${settings.headingFontSize + 4}px` }}
                    className="font-bold uppercase tracking-wider text-slate-900"
                >
                    {profile.fullName || 'YOUR NAME'}
                </h1>
                {profile.headline && (
                    <p className="text-xs font-medium text-slate-700 mt-0.5 tracking-wide">
                        {profile.headline}
                    </p>
                )}

                <div className="flex flex-wrap justify-center items-center gap-x-2.5 gap-y-0.5 text-xs text-slate-600 mt-1.5 font-mono">
                    {profile.email && (
                        <a href={`mailto:${profile.email}`} className="hover:underline">
                            {profile.email}
                        </a>
                    )}
                    {profile.phone && <span>• {profile.phone}</span>}
                    {profile.location && <span>• {profile.location}</span>}
                    {profile.linkedin && (
                        <span>
              •{' '}
                            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-blue-700 hover:underline">
                LinkedIn
              </a>
            </span>
                    )}
                    {profile.github && (
                        <span>
              •{' '}
                            <a href={profile.github} target="_blank" rel="noreferrer" className="text-blue-700 hover:underline">
                GitHub
              </a>
            </span>
                    )}
                    {profile.website && (
                        <span>
              •{' '}
                            <a href={profile.website} target="_blank" rel="noreferrer" className="text-blue-700 hover:underline">
                Portfolio
              </a>
            </span>
                    )}
                </div>
            </header>

            {/* Structured Sections */}
            <div className="space-y-3.5">
                {sortedBlocks.map((block) => {
                    if (block.type === 'header') return null;

                    switch (block.type) {
                        case 'summary':
                            if (!summary) return null;
                            return (
                                <section key={block.id} className="space-y-1 break-inside-avoid">
                                    <h2
                                        style={{ borderColor: accentColor }}
                                        className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b pb-0.5"
                                    >
                                        Professional Summary
                                    </h2>
                                    <div className="text-slate-800 text-xs leading-relaxed">
                                        <RichTextRenderer content={summary} />
                                    </div>
                                </section>
                            );

                        case 'skills':
                            if (skills.length === 0) return null;
                            return (
                                <section key={block.id} className="space-y-1 break-inside-avoid">
                                    <h2
                                        style={{ borderColor: accentColor }}
                                        className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b pb-0.5"
                                    >
                                        Technical Skills
                                    </h2>
                                    <div className="space-y-1 text-xs text-slate-800 pt-0.5">
                                        {skills.map((cat) => (
                                            <div key={cat.id} className="leading-snug">
                                                <span className="font-bold text-slate-900">{cat.name}: </span>
                                                <span>{cat.skills.map((s) => s.name).join(', ')}</span>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            );

                        case 'experience':
                            if (experience.length === 0) return null;
                            return (
                                <section key={block.id} className="space-y-2">
                                    <h2
                                        style={{ borderColor: accentColor }}
                                        className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b pb-0.5"
                                    >
                                        Professional Experience
                                    </h2>
                                    <div className="space-y-2.5">
                                        {experience.map((exp) => (
                                            <div key={exp.id} className="space-y-0.5 break-inside-avoid">
                                                <div className="flex justify-between items-baseline text-xs">
                          <span className="font-bold text-slate-900 text-[13px]">
                            {exp.company}
                          </span>
                                                    <span className="text-slate-600 font-medium">
                            {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                          </span>
                                                </div>
                                                <div className="flex justify-between items-baseline text-xs text-slate-700 italic">
                                                    <span>{exp.position}</span>
                                                    {exp.location && <span>{exp.location}</span>}
                                                </div>
                                                {exp.description && (
                                                    <div className="text-slate-800 text-xs leading-relaxed pt-0.5">
                                                        <RichTextRenderer content={exp.description} />
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            );

                        case 'projects':
                            if (projects.length === 0) return null;
                            return (
                                <section key={block.id} className="space-y-2">
                                    <h2
                                        style={{ borderColor: accentColor }}
                                        className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b pb-0.5"
                                    >
                                        Featured Projects
                                    </h2>
                                    <div className="space-y-2">
                                        {projects.map((proj) => (
                                            <div key={proj.id} className="space-y-0.5 break-inside-avoid">
                                                <div className="flex justify-between items-baseline text-xs">
                                                    <div className="flex items-center gap-1.5 font-bold text-slate-900">
                                                        <span>{proj.name}</span>
                                                        {proj.technologies.length > 0 && (
                                                            <span className="font-normal text-slate-600 text-[11px]">
                                | {proj.technologies.join(', ')}
                              </span>
                                                        )}
                                                    </div>
                                                    {proj.url && (
                                                        <a
                                                            href={proj.url}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="text-blue-700 hover:underline inline-flex items-center gap-0.5"
                                                        >
                                                            Code / Demo <ExternalLink className="w-2.5 h-2.5" />
                                                        </a>
                                                    )}
                                                </div>
                                                {proj.description && (
                                                    <div className="text-slate-800 text-xs leading-relaxed">
                                                        <RichTextRenderer content={proj.description} />
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            );

                        case 'education':
                            if (education.length === 0) return null;
                            return (
                                <section key={block.id} className="space-y-1.5 break-inside-avoid">
                                    <h2
                                        style={{ borderColor: accentColor }}
                                        className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b pb-0.5"
                                    >
                                        Education
                                    </h2>
                                    <div className="space-y-1.5">
                                        {education.map((edu) => (
                                            <div key={edu.id} className="text-xs break-inside-avoid">
                                                <div className="flex justify-between items-baseline font-bold text-slate-900">
                                                    <span>{edu.institution}</span>
                                                    <span className="font-medium text-slate-600 font-mono">
                            {edu.startDate} – {edu.endDate}
                          </span>
                                                </div>
                                                <div className="text-slate-700">
                                                    {edu.degree} {edu.field && `in ${edu.field}`}
                                                </div>
                                                {edu.description && (
                                                    <div className="text-slate-700 pt-0.5">
                                                        <RichTextRenderer content={edu.description} />
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            );

                        case 'certifications':
                            if (certifications.length === 0) return null;
                            return (
                                <section key={block.id} className="space-y-1 break-inside-avoid">
                                    <h2
                                        style={{ borderColor: accentColor }}
                                        className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b pb-0.5"
                                    >
                                        Certifications & Training
                                    </h2>
                                    <div className="space-y-1 text-xs pt-0.5">
                                        {certifications.map((cert) => (
                                            <div key={cert.id} className="flex justify-between items-baseline">
                                                <span className="font-semibold text-slate-900">{cert.name} — <span className="font-normal text-slate-600">{cert.issuer}</span></span>
                                                {cert.issueDate && <span className="text-slate-500 font-mono">{cert.issueDate}</span>}
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            );

                        case 'achievements':
                            if (achievements.length === 0) return null;
                            return (
                                <section key={block.id} className="space-y-1 break-inside-avoid">
                                    <h2
                                        style={{ borderColor: accentColor }}
                                        className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b pb-0.5"
                                    >
                                        Honors & Achievements
                                    </h2>
                                    <div className="space-y-1 text-xs pt-0.5">
                                        {achievements.map((ach) => (
                                            <div key={ach.id} className="space-y-0.5">
                                                <div className="flex justify-between items-baseline font-semibold text-slate-900">
                                                    <span>{ach.title}</span>
                                                    {ach.date && <span className="text-slate-500 font-normal font-mono">{ach.date}</span>}
                                                </div>
                                                {ach.description && <RichTextRenderer content={ach.description} />}
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            );

                        case 'custom': {
                            const sec = customSections.find((s) => s.blockId === block.id);
                            if (!sec || sec.items.length === 0) return null;
                            return (
                                <section key={block.id} className="space-y-1 break-inside-avoid">
                                    <h2
                                        style={{ borderColor: accentColor }}
                                        className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b pb-0.5"
                                    >
                                        {sec.title}
                                    </h2>
                                    <div className="space-y-1.5 pt-0.5">
                                        {sec.items.map((item) => (
                                            <div key={item.id} className="text-xs">
                                                <div className="flex justify-between items-baseline font-semibold text-slate-900">
                                                    <span>{item.title}</span>
                                                    {item.date && <span className="text-slate-500 font-normal font-mono">{item.date}</span>}
                                                </div>
                                                {item.subtitle && <div className="text-slate-600 italic">{item.subtitle}</div>}
                                                {item.content && <RichTextRenderer content={item.content} />}
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            );
                        }

                        default:
                            return null;
                    }
                })}
            </div>
        </div>
    );
};
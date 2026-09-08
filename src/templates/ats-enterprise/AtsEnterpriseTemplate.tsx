import React from 'react';
import { Resume } from '@/features/resume/resume.types';
import { RichTextRenderer } from '../components/RichTextRenderer';
import { ExternalLink } from 'lucide-react';

interface AtsEnterpriseTemplateProps {
    resume: Resume;
}

export const AtsEnterpriseTemplate: React.FC<AtsEnterpriseTemplateProps> = ({ resume }) => {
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

    const accentColor = settings.primaryColor || '#1e3a8a';

    // Respect configured block ordering
    const sortedBlocks = [...blocks]
        .filter((b) => b.visible)
        .sort((a, b) => a.order - b.order);

    return (
        <div style={containerStyle} className="w-full h-full min-h-full flex flex-col box-border">
            {/* ================= HEADER SECTION ================= */}
            <header className="border-b border-slate-400 pb-2 mb-4">
                <h1
                    style={{ fontSize: `${settings.headingFontSize + 4}px`, color: accentColor }}
                    className="font-bold uppercase tracking-wider text-slate-900"
                >
                    {profile.fullName || 'YOUR NAME'}
                </h1>
                {profile.headline && (
                    <p className="text-xs font-semibold text-slate-700 tracking-wide mt-0.5">
                        {profile.headline}
                    </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-0.5 text-xs text-slate-700 mt-2 font-mono">
                    {profile.email && (
                        <div>
                            <span className="font-semibold text-slate-900">Email: </span>
                            <a href={`mailto:${profile.email}`} className="hover:underline">
                                {profile.email}
                            </a>
                        </div>
                    )}
                    {profile.phone && (
                        <div>
                            <span className="font-semibold text-slate-900">Phone: </span>
                            <span>{profile.phone}</span>
                        </div>
                    )}
                    {profile.linkedin && (
                        <div className="truncate">
                            <span className="font-semibold text-slate-900">LinkedIn: </span>
                            <a
                                href={profile.linkedin}
                                target="_blank"
                                rel="noreferrer"
                                className="text-blue-700 hover:underline"
                            >
                                {profile.linkedin}
                            </a>
                        </div>
                    )}
                    {profile.github && (
                        <div className="truncate">
                            <span className="font-semibold text-slate-900">GitHub: </span>
                            <a
                                href={profile.github}
                                target="_blank"
                                rel="noreferrer"
                                className="text-blue-700 hover:underline"
                            >
                                {profile.github}
                            </a>
                        </div>
                    )}
                    {profile.location && (
                        <div className="sm:col-span-2">
                            <span className="font-semibold text-slate-900">Location: </span>
                            <span>{profile.location}</span>
                        </div>
                    )}
                </div>
            </header>

            {/* ================= ORDERED SECTIONS ================= */}
            <div className="space-y-4">
                {sortedBlocks.map((block) => {
                    if (block.type === 'header') return null; // Header rendered statically above

                    switch (block.type) {
                        case 'summary':
                            if (!summary) return null;
                            return (
                                <section key={block.id} className="space-y-1 break-inside-avoid">
                                    <h2
                                        style={{ borderColor: accentColor }}
                                        className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b pb-0.5"
                                    >
                                        Profile Summary
                                    </h2>
                                    <div className="text-slate-800 text-xs leading-relaxed pt-1">
                                        <RichTextRenderer content={summary} />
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
                                        Work Experience
                                    </h2>
                                    <div className="space-y-3 pt-0.5">
                                        {experience.map((exp) => (
                                            <div key={exp.id} className="space-y-1 break-inside-avoid">
                                                <div className="flex justify-between items-baseline text-xs">
                          <span className="font-bold text-slate-900 uppercase">
                            {exp.company}
                              {exp.location && ` — ${exp.location}`}
                          </span>
                                                    <span className="text-slate-600 font-medium">
                            {exp.startDate} – {exp.current ? 'Till now' : exp.endDate}
                          </span>
                                                </div>
                                                {exp.position && (
                                                    <div className="text-xs font-semibold text-slate-700 italic">
                                                        {exp.position}
                                                    </div>
                                                )}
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

                        case 'skills':
                            if (skills.length === 0) return null;
                            return (
                                <section key={block.id} className="space-y-2 break-inside-avoid">
                                    <h2
                                        style={{ borderColor: accentColor }}
                                        className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b pb-0.5"
                                    >
                                        Technical Skills
                                    </h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-1">
                                        {skills.map((cat) => (
                                            <div key={cat.id} className="text-xs space-y-1">
                        <span className="font-bold text-slate-900 block border-b border-slate-200 pb-0.5">
                          {cat.name}
                        </span>
                                                <ul className="space-y-0.5 text-slate-700">
                                                    {cat.skills.map((skill) => (
                                                        <li key={skill.id} className="flex items-start">
                                                            <span className="mr-1.5 text-slate-400">•</span>
                                                            <span>{skill.name}</span>
                                                        </li>
                                                    ))}
                                                </ul>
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
                                        Project Details
                                    </h2>
                                    <div className="space-y-3 pt-0.5">
                                        {projects.map((proj) => (
                                            <div key={proj.id} className="space-y-1 break-inside-avoid">
                                                <div className="flex justify-between items-baseline text-xs">
                          <span className="font-bold text-slate-900 flex items-center gap-1.5">
                            {proj.name}
                              {proj.url && (
                                  <a
                                      href={proj.url}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="text-blue-600 hover:underline inline-flex items-center"
                                  >
                                      <ExternalLink className="w-3 h-3" />
                                  </a>
                              )}
                          </span>
                                                </div>
                                                {proj.technologies.length > 0 && (
                                                    <div className="text-xs text-slate-700">
                                                        <span className="font-semibold text-slate-900">Technologies: </span>
                                                        {proj.technologies.join(', ')}
                                                    </div>
                                                )}
                                                {proj.description && (
                                                    <div className="text-slate-800 text-xs leading-relaxed pt-0.5">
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
                                    <div className="space-y-2 pt-0.5">
                                        {education.map((edu) => (
                                            <div key={edu.id} className="text-xs">
                                                <div className="flex justify-between items-baseline font-bold text-slate-900">
                          <span>
                            {edu.degree} {edu.field && `(${edu.field})`} — {edu.institution}
                          </span>
                                                    <span className="font-medium text-slate-600">
                            {edu.startDate} – {edu.endDate}
                          </span>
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
                                <section key={block.id} className="space-y-1.5 break-inside-avoid">
                                    <h2
                                        style={{ borderColor: accentColor }}
                                        className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b pb-0.5"
                                    >
                                        Certifications
                                    </h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5">
                                        {certifications.map((cert) => (
                                            <div key={cert.id} className="text-xs">
                                                <span className="font-semibold text-slate-900">{cert.name}</span>
                                                <div className="text-slate-600">
                                                    {cert.issuer} {cert.issueDate && `• ${cert.issueDate}`}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            );

                        case 'achievements':
                            if (achievements.length === 0) return null;
                            return (
                                <section key={block.id} className="space-y-1.5 break-inside-avoid">
                                    <h2
                                        style={{ borderColor: accentColor }}
                                        className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b pb-0.5"
                                    >
                                        Key Achievements
                                    </h2>
                                    <div className="space-y-1.5 pt-0.5">
                                        {achievements.map((ach) => (
                                            <div key={ach.id} className="text-xs">
                                                <div className="flex justify-between font-semibold text-slate-900">
                                                    <span>{ach.title}</span>
                                                    {ach.date && <span className="text-slate-500 font-normal">{ach.date}</span>}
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
                                <section key={block.id} className="space-y-1.5 break-inside-avoid">
                                    <h2
                                        style={{ borderColor: accentColor }}
                                        className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b pb-0.5"
                                    >
                                        {sec.title}
                                    </h2>
                                    <div className="space-y-2 pt-0.5">
                                        {sec.items.map((item) => (
                                            <div key={item.id} className="text-xs space-y-0.5">
                                                <div className="flex justify-between font-semibold text-slate-900">
                                                    <span>{item.title}</span>
                                                    {item.date && <span className="text-slate-500 font-normal">{item.date}</span>}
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
import React from 'react';
import { Resume } from '@/features/resume/resume.types';
import { RichTextRenderer } from '../components/RichTextRenderer';
import { ExternalLink } from 'lucide-react';

interface SplitSidebarTemplateProps {
    resume: Resume;
}

export const SplitSidebarTemplate: React.FC<SplitSidebarTemplateProps> = ({ resume }) => {
    const { profile, summary, experience, education, skills, projects, certifications, achievements, customSections, settings } = resume;

    const containerStyle: React.CSSProperties = {
        fontFamily: settings.fontFamily || 'Inter',
        fontSize: `${settings.bodyFontSize}px`,
        lineHeight: settings.lineHeight,
        color: settings.textColor || '#1f2937',
        backgroundColor: settings.backgroundColor || '#ffffff',
        padding: `${settings.margins}mm`,
    };

    const accentColor = settings.primaryColor || '#1e293b';

    return (
        <div style={containerStyle} className="w-full h-full min-h-full flex flex-col box-border">
            <div className="grid grid-cols-12 gap-6 flex-1">

                {/* ================= LEFT SIDEBAR COLUMN (~32%) ================= */}
                <aside className="col-span-4 pr-5 border-r border-slate-300 flex flex-col space-y-5">

                    {/* Contact Details */}
                    <div className="space-y-1 text-xs text-slate-800 leading-tight">
                        {profile.email && <div className="font-semibold break-all">{profile.email}</div>}
                        {profile.phone && <div>{profile.phone}</div>}
                        {profile.location && <div>{profile.location}</div>}
                    </div>

                    {/* Sidebar Skills (Compact Bullet List) */}
                    {skills.length > 0 && (
                        <div className="space-y-2">
                            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-1">
                                Skills
                            </h3>
                            <ul className="space-y-1 text-xs text-slate-700">
                                {skills.flatMap((cat) => cat.skills).map((skill) => (
                                    <li key={skill.id} className="flex items-start">
                                        <span className="mr-1.5 text-slate-400 font-bold">•</span>
                                        <span>{skill.name}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Education */}
                    {education.length > 0 && (
                        <div className="space-y-2">
                            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-1">
                                Education
                            </h3>
                            <div className="space-y-3">
                                {education.map((edu) => (
                                    <div key={edu.id} className="text-xs space-y-0.5">
                                        <div className="font-bold text-slate-800 leading-tight">
                                            {edu.degree} {edu.field && `in ${edu.field}`}
                                        </div>
                                        <div className="text-slate-600 font-medium">{edu.institution}</div>
                                        <div className="text-slate-400 text-[11px]">
                                            {edu.startDate} — {edu.endDate}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Web, Portfolios & Profiles */}
                    {(profile.website || profile.linkedin || profile.github) && (
                        <div className="space-y-2">
                            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-1">
                                Websites & Profiles
                            </h3>
                            <div className="space-y-1.5 text-xs">
                                {profile.linkedin && (
                                    <a
                                        href={profile.linkedin}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="block text-blue-600 hover:underline break-all"
                                    >
                                        {profile.linkedin.replace(/^https?:\/\//, '')}
                                    </a>
                                )}
                                {profile.github && (
                                    <a
                                        href={profile.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="block text-blue-600 hover:underline break-all"
                                    >
                                        {profile.github.replace(/^https?:\/\//, '')}
                                    </a>
                                )}
                                {profile.website && (
                                    <a
                                        href={profile.website}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="block text-blue-600 hover:underline break-all"
                                    >
                                        {profile.website.replace(/^https?:\/\//, '')}
                                    </a>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Certifications (if in sidebar) */}
                    {certifications.length > 0 && (
                        <div className="space-y-2">
                            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-1">
                                Certifications
                            </h3>
                            <div className="space-y-2 text-xs">
                                {certifications.map((cert) => (
                                    <div key={cert.id}>
                                        <div className="font-semibold text-slate-800">{cert.name}</div>
                                        <div className="text-[11px] text-slate-500">{cert.issuer} {cert.issueDate && `• ${cert.issueDate}`}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </aside>

                {/* ================= RIGHT MAIN COLUMN (~68%) ================= */}
                <main className="col-span-8 flex flex-col space-y-5">

                    {/* Header Title with Vertical Accent Pillar */}
                    <div className="flex items-center gap-3">
                        <div
                            style={{ backgroundColor: accentColor }}
                            className="w-1.5 self-stretch rounded-sm min-h-[44px]"
                        />
                        <div>
                            <h1
                                style={{ fontSize: `${settings.headingFontSize + 6}px` }}
                                className="font-light tracking-wide uppercase text-slate-900 leading-none"
                            >
                                {profile.fullName || 'YOUR NAME'}
                            </h1>
                            {profile.headline && (
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 mt-1">
                                    {profile.headline}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Professional Summary */}
                    {summary && (
                        <section className="space-y-1.5">
                            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                                Summary
                            </h2>
                            <div className="text-slate-700 leading-relaxed">
                                <RichTextRenderer content={summary} />
                            </div>
                        </section>
                    )}

                    {/* Professional Experience */}
                    {experience.length > 0 && (
                        <section className="space-y-3">
                            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                                Experience
                            </h2>
                            <div className="space-y-4">
                                {experience.map((exp) => (
                                    <div key={exp.id} className="space-y-1 break-inside-avoid">
                                        <div className="leading-tight">
                      <span className="font-bold text-slate-900 text-xs uppercase">
                        {exp.company}
                      </span>
                                            {exp.position && (
                                                <span className="text-xs text-slate-800 font-medium">
                          {' '}– {exp.position}
                        </span>
                                            )}
                                        </div>
                                        <div className="flex justify-between items-center text-[11px] text-slate-500 italic">
                                            <span>{exp.location}</span>
                                            <span>
                        {exp.startDate} – {exp.current ? 'Current' : exp.endDate}
                      </span>
                                        </div>
                                        {exp.description && (
                                            <div className="pt-1 text-slate-700">
                                                <RichTextRenderer content={exp.description} />
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Key Projects */}
                    {projects.length > 0 && (
                        <section className="space-y-2">
                            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                                Projects
                            </h2>
                            <div className="space-y-3">
                                {projects.map((proj) => (
                                    <div key={proj.id} className="space-y-0.5 break-inside-avoid">
                                        <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-900 flex items-center gap-1">
                        {proj.name}
                          {proj.url && (
                              <a href={proj.url} target="_blank" rel="noreferrer" className="text-blue-600">
                                  <ExternalLink className="w-3 h-3 inline" />
                              </a>
                          )}
                      </span>
                                            {proj.technologies.length > 0 && (
                                                <span className="text-[11px] text-slate-500">
                          {proj.technologies.join(', ')}
                        </span>
                                            )}
                                        </div>
                                        {proj.description && <RichTextRenderer content={proj.description} />}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Key Achievements */}
                    {achievements.length > 0 && (
                        <section className="space-y-2">
                            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                                Achievements
                            </h2>
                            <div className="space-y-2">
                                {achievements.map((ach) => (
                                    <div key={ach.id} className="text-xs space-y-0.5">
                                        <div className="flex justify-between font-semibold text-slate-800">
                                            <span>{ach.title}</span>
                                            {ach.date && <span className="text-slate-500 font-normal">{ach.date}</span>}
                                        </div>
                                        {ach.description && <RichTextRenderer content={ach.description} />}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Custom Sections */}
                    {customSections.map((sec) => (
                        <section key={sec.id} className="space-y-2">
                            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                                {sec.title}
                            </h2>
                            <div className="space-y-2">
                                {sec.items.map((item) => (
                                    <div key={item.id} className="text-xs space-y-0.5">
                                        <div className="flex justify-between font-semibold text-slate-800">
                                            <span>{item.title}</span>
                                            {item.date && <span className="text-slate-500 font-normal">{item.date}</span>}
                                        </div>
                                        {item.subtitle && <div className="italic text-slate-600">{item.subtitle}</div>}
                                        {item.content && <RichTextRenderer content={item.content} />}
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}
                </main>
            </div>
        </div>
    );
};
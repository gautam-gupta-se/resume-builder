import React from 'react';
import { Resume } from '@/features/resume/resume.types';
import { RichTextRenderer } from '../components/RichTextRenderer';
import { ExternalLink, Mail, Phone, MapPin, Globe, Github,Linkedin } from 'lucide-react';
import {
    FaGithub,
    FaLinkedin,
} from 'react-icons/fa';
interface TechMatrixTemplateProps {
    resume: Resume;
}

export const TechMatrixTemplate: React.FC<TechMatrixTemplateProps> = ({ resume }) => {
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
        settings,
    } = resume;

    const containerStyle: React.CSSProperties = {
        fontFamily: settings.fontFamily || 'Inter',
        fontSize: `${settings.bodyFontSize}px`,
        lineHeight: settings.lineHeight,
        color: settings.textColor || '#1e293b',
        backgroundColor: settings.backgroundColor || '#ffffff',
        padding: `${settings.margins}mm`,
    };

    const primaryColor = settings.primaryColor || '#0f766e';

    return (
        <div style={containerStyle} className="w-full h-full min-h-full flex flex-col box-border">
            {/* Top Banner Header */}
            <header className="border-b-2 pb-4 mb-5" style={{ borderColor: primaryColor }}>
                <div className="flex justify-between items-end">
                    <div>
                        <h1
                            style={{ fontSize: `${settings.headingFontSize + 6}px` }}
                            className="font-bold text-slate-900 tracking-tight leading-none uppercase"
                        >
                            {profile.fullName || 'YOUR NAME'}
                        </h1>
                        {profile.headline && (
                            <p style={{ color: primaryColor }} className="text-sm font-semibold tracking-wide mt-1">
                                {profile.headline}
                            </p>
                        )}
                    </div>
                    <div className="text-right text-xs text-slate-600 space-y-0.5">
                        {profile.location && (
                            <div className="flex items-center justify-end gap-1">
                                <MapPin className="w-3 h-3 text-slate-400" />
                                <span>{profile.location}</span>
                            </div>
                        )}
                        {profile.phone && (
                            <div className="flex items-center justify-end gap-1">
                                <Phone className="w-3 h-3 text-slate-400" />
                                <span>{profile.phone}</span>
                            </div>
                        )}
                        {profile.email && (
                            <div className="flex items-center justify-end gap-1 font-medium text-slate-800">
                                <Mail className="w-3 h-3 text-slate-400" />
                                <a href={`mailto:${profile.email}`} className="hover:underline">
                                    {profile.email}
                                </a>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Grid: 4-Column Left Tech Matrix Rail & 8-Column Experience Pillar */}
            <div className="grid grid-cols-12 gap-6 flex-1">

                {/* Left Matrix Rail (35%) */}
                <aside className="col-span-4 space-y-5 border-r border-slate-200 pr-5">
                    {/* Tech Matrix Chips */}
                    {skills.length > 0 && (
                        <div className="space-y-3">
                            <h2
                                style={{ color: primaryColor }}
                                className="text-xs font-bold uppercase tracking-widest border-b pb-1"
                            >
                                Technical Stack
                            </h2>
                            <div className="space-y-3">
                                {skills.map((cat) => (
                                    <div key={cat.id} className="space-y-1.5">
                    <span className="text-[11px] font-bold text-slate-800 uppercase tracking-wider block">
                      {cat.name}
                    </span>
                                        <div className="flex flex-wrap gap-1">
                                            {cat.skills.map((skill) => (
                                                <span
                                                    key={skill.id}
                                                    className="px-2 py-0.5 bg-slate-100 border border-slate-200 text-slate-800 text-[11px] rounded font-medium"
                                                >
                          {skill.name}
                        </span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Certifications Badge Stack */}
                    {certifications.length > 0 && (
                        <div className="space-y-2">
                            <h2
                                style={{ color: primaryColor }}
                                className="text-xs font-bold uppercase tracking-widest border-b pb-1"
                            >
                                Certifications
                            </h2>
                            <div className="space-y-2 text-xs">
                                {certifications.map((cert) => (
                                    <div key={cert.id} className="space-y-0.5">
                                        <div className="font-bold text-slate-800">{cert.name}</div>
                                        <div className="text-[11px] text-slate-500">
                                            {cert.issuer} {cert.issueDate && `• ${cert.issueDate}`}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Education */}
                    {education.length > 0 && (
                        <div className="space-y-2">
                            <h2
                                style={{ color: primaryColor }}
                                className="text-xs font-bold uppercase tracking-widest border-b pb-1"
                            >
                                Education
                            </h2>
                            <div className="space-y-2.5 text-xs">
                                {education.map((edu) => (
                                    <div key={edu.id} className="space-y-0.5">
                                        <div className="font-bold text-slate-800 leading-snug">{edu.degree}</div>
                                        <div className="text-slate-600 font-medium">
                                            {edu.field && `${edu.field}, `}{edu.institution}
                                        </div>
                                        <div className="text-[11px] text-slate-400">
                                            {edu.startDate} – {edu.endDate}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Profiles & Links */}
                    {(profile.github || profile.linkedin || profile.website) && (
                        <div className="space-y-2">
                            <h2
                                style={{ color: primaryColor }}
                                className="text-xs font-bold uppercase tracking-widest border-b pb-1"
                            >
                                Profiles & Repos
                            </h2>
                            <div className="space-y-1.5 text-xs">
                                {profile.github && (
                                    <a
                                        href={profile.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center gap-1.5 text-slate-700 hover:text-slate-900 truncate"
                                    >
                                        <FaGithub className="w-3.5 h-3.5 shrink-0" />
                                        <span>{profile.github.replace(/^https?:\/\//, '')}</span>
                                    </a>
                                )}
                                {profile.linkedin && (
                                    <a
                                        href={profile.linkedin}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center gap-1.5 text-slate-700 hover:text-slate-900 truncate"
                                    >
                                        <FaLinkedin className="w-3.5 h-3.5 shrink-0" />
                                        <span>{profile.linkedin.replace(/^https?:\/\//, '')}</span>
                                    </a>
                                )}
                                {profile.website && (
                                    <a
                                        href={profile.website}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex items-center gap-1.5 text-slate-700 hover:text-slate-900 truncate"
                                    >
                                        <Globe className="w-3.5 h-3.5 shrink-0" />
                                        <span>{profile.website.replace(/^https?:\/\//, '')}</span>
                                    </a>
                                )}
                            </div>
                        </div>
                    )}
                </aside>

                {/* Right Main Narrative Column (65%) */}
                <main className="col-span-8 space-y-5">
                    {/* Executive Summary */}
                    {summary && (
                        <section className="space-y-1.5">
                            <h2
                                style={{ color: primaryColor }}
                                className="text-xs font-bold uppercase tracking-widest border-b pb-1"
                            >
                                Architectural Summary
                            </h2>
                            <div className="text-slate-700 text-xs leading-relaxed">
                                <RichTextRenderer content={summary} />
                            </div>
                        </section>
                    )}

                    {/* Work Experience */}
                    {experience.length > 0 && (
                        <section className="space-y-3">
                            <h2
                                style={{ color: primaryColor }}
                                className="text-xs font-bold uppercase tracking-widest border-b pb-1"
                            >
                                Experience & System Contributions
                            </h2>
                            <div className="space-y-3.5">
                                {experience.map((exp) => (
                                    <div key={exp.id} className="space-y-1 break-inside-avoid">
                                        <div className="flex justify-between items-baseline">
                      <span className="font-bold text-slate-900 text-xs uppercase tracking-wide">
                        {exp.position}
                      </span>
                                            <span className="text-[11px] text-slate-500 font-mono">
                        {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                      </span>
                                        </div>
                                        <div className="flex justify-between items-baseline text-xs text-slate-600 font-medium">
                                            <span>{exp.company}</span>
                                            {exp.location && <span>{exp.location}</span>}
                                        </div>
                                        {exp.description && (
                                            <div className="text-slate-700 text-xs leading-relaxed pt-0.5">
                                                <RichTextRenderer content={exp.description} />
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Enterprise Projects */}
                    {projects.length > 0 && (
                        <section className="space-y-3">
                            <h2
                                style={{ color: primaryColor }}
                                className="text-xs font-bold uppercase tracking-widest border-b pb-1"
                            >
                                Key Technical Projects
                            </h2>
                            <div className="space-y-3">
                                {projects.map((proj) => (
                                    <div key={proj.id} className="space-y-1 break-inside-avoid">
                                        <div className="flex justify-between items-baseline text-xs">
                                            <div className="flex items-center gap-1 font-bold text-slate-900">
                                                <span>{proj.name}</span>
                                                {proj.url && (
                                                    <a href={proj.url} target="_blank" rel="noreferrer" className="text-blue-600">
                                                        <ExternalLink className="w-3 h-3 inline ml-0.5" />
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                        {proj.technologies.length > 0 && (
                                            <div className="text-[11px] font-semibold text-slate-600">
                                                Technologies: {proj.technologies.join(', ')}
                                            </div>
                                        )}
                                        {proj.description && (
                                            <div className="text-slate-700 text-xs leading-relaxed">
                                                <RichTextRenderer content={proj.description} />
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Key Achievements */}
                    {achievements.length > 0 && (
                        <section className="space-y-2">
                            <h2
                                style={{ color: primaryColor }}
                                className="text-xs font-bold uppercase tracking-widest border-b pb-1"
                            >
                                Achievements
                            </h2>
                            <div className="space-y-1.5 text-xs">
                                {achievements.map((ach) => (
                                    <div key={ach.id} className="space-y-0.5">
                                        <div className="flex justify-between items-baseline font-bold text-slate-800">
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
                            <h2
                                style={{ color: primaryColor }}
                                className="text-xs font-bold uppercase tracking-widest border-b pb-1"
                            >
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
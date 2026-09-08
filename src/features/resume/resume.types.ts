import { type JSONContent } from '@tiptap/react';

export type ResumeBlockType =
    | 'header'
    | 'summary'
    | 'experience'
    | 'education'
    | 'skills'
    | 'projects'
    | 'certifications'
    | 'achievements'
    | 'custom';

export interface ResumeBlock {
    id: string;
    type: ResumeBlockType;
    title: string;
    visible: boolean;
    order: number;
}

export interface Profile {
    fullName: string;
    headline: string;
    email: string;
    phone: string;
    location: string;
    website: string;
    linkedin: string;
    github: string;
    avatarUrl?: string;
}

export interface ExperienceItem {
    id: string;
    company: string;
    position: string;
    location: string;
    startDate: string;
    endDate: string;
    current: boolean;
    description: JSONContent | null;
}

export interface EducationItem {
    id: string;
    institution: string;
    degree: string;
    field: string;
    startDate: string;
    endDate: string;
    description: JSONContent | null;
}

export interface SkillCategory {
    id: string;
    name: string;
    skills: { id: string; name: string; level?: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert' }[];
}

export interface ProjectItem {
    id: string;
    name: string;
    description: JSONContent | null;
    technologies: string[];
    url: string;
}

export interface CertificationItem {
    id: string;
    name: string;
    issuer: string;
    issueDate: string;
    url: string;
}

export interface AchievementItem {
    id: string;
    title: string;
    date: string;
    description: JSONContent | null;
}

export interface CustomSectionItem {
    id: string;
    title: string;
    subtitle?: string;
    date?: string;
    content: JSONContent | null;
}

export interface CustomSection {
    id: string;
    blockId: string;
    title: string;
    items: CustomSectionItem[];
}

export type PageSize = 'A4' | 'Letter';
export type LayoutColumns = '1' | '2';
export type FontFamily = 'Inter' | 'Merriweather' | 'JetBrains Mono';
export type TemplateId = 'modern' | 'classic' | 'split-sidebar' | 'ats-enterprise'|'faang-linear' | 'tech-matrix';
export interface ResumeSettings {
    template: TemplateId;
    pageSize: PageSize;
    layoutColumns: LayoutColumns;
    margins: number; // in mm
    fontFamily: FontFamily;
    bodyFontSize: number; // in px
    headingFontSize: number; // in px
    lineHeight: number; // relative unitless scale
    primaryColor: string;
    secondaryColor: string;
    textColor: string;
    backgroundColor: string;
    sectionSpacing: number; // in px
}

export interface ResumeMetadata {
    createdAt: string;
    updatedAt: string;
    version: number;
}

export interface Resume {
    id: string;
    title: string;
    schemaVersion: number;
    metadata: ResumeMetadata;
    profile: Profile;
    summary: JSONContent | null;
    experience: ExperienceItem[];
    education: EducationItem[];
    skills: SkillCategory[];
    projects: ProjectItem[];
    certifications: CertificationItem[];
    achievements: AchievementItem[];
    customSections: CustomSection[];
    blocks: ResumeBlock[];
    settings: ResumeSettings;
}

export interface ResumeSummary {
    id: string;
    title: string;
    updatedAt: string;
}
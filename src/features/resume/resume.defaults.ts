import { Resume, ResumeSettings } from './resume.types';

export const defaultSettings: ResumeSettings = {
    template: 'modern',
    pageSize: 'A4',
    layoutColumns: '1',
    margins: 15,
    fontFamily: 'Inter',
    bodyFontSize: 13,
    headingFontSize: 20,
    lineHeight: 1.5,
    primaryColor: '#2563eb',
    secondaryColor: '#475569',
    textColor: '#0f172a',
    backgroundColor: '#ffffff',
    sectionSpacing: 16,
};

export function createDefaultResume(id = crypto.randomUUID(), title = 'Untitled Resume'): Resume {
    const timestamp = new Date().toISOString();

    return {
        id,
        title,
        schemaVersion: 1,
        metadata: {
            createdAt: timestamp,
            updatedAt: timestamp,
            version: 1,
        },
        profile: {
            fullName: 'Alex Morgan',
            headline: 'Staff Frontend Engineer & System Architect',
            email: 'alex.morgan@example.com',
            phone: '+1 (555) 019-2834',
            location: 'San Francisco, CA',
            website: 'https://alexmorgan.dev',
            linkedin: 'https://linkedin.com/in/alexmorgan-dev',
            github: 'https://github.com/alexmorgan',
            avatarUrl: '',
        },
        summary: {
            type: 'doc',
            content: [
                {
                    type: 'paragraph',
                    content: [
                        {
                            type: 'text',
                            text: 'Frontend Architect with 8+ years of experience leading cross-functional teams in high-scale SaaS environments. Expert in React internals, micro-frontends, design systems, and client-side performance engineering.',
                        },
                    ],
                },
            ],
        },
        experience: [
            {
                id: crypto.randomUUID(),
                company: 'Apex Cloud Solutions',
                position: 'Staff Frontend Engineer',
                location: 'San Francisco, CA',
                startDate: '2021-03',
                endDate: '',
                current: true,
                description: {
                    type: 'doc',
                    content: [
                        {
                            type: 'paragraph',
                            content: [
                                {
                                    type: 'text',
                                    text: 'Architected the core UI platform serving 2M+ active business tenants. Reduced initial page load latency by 42% through module federation and aggressive chunk streaming.',
                                },
                            ],
                        },
                    ],
                },
            },
        ],
        education: [
            {
                id: crypto.randomUUID(),
                institution: 'University of California, Berkeley',
                degree: 'Bachelor of Science',
                field: 'Computer Science',
                startDate: '2013-08',
                endDate: '2017-05',
                description: null,
            },
        ],
        skills: [
            {
                id: crypto.randomUUID(),
                name: 'Core Engineering',
                skills: [
                    { id: crypto.randomUUID(), name: 'TypeScript', level: 'Expert' },
                    { id: crypto.randomUUID(), name: 'React', level: 'Expert' },
                    { id: crypto.randomUUID(), name: 'Next.js', level: 'Advanced' },
                    { id: crypto.randomUUID(), name: 'Web Standards', level: 'Expert' },
                ],
            },
        ],
        projects: [
            {
                id: crypto.randomUUID(),
                name: 'Micro-State Engine',
                description: {
                    type: 'doc',
                    content: [
                        {
                            type: 'paragraph',
                            content: [
                                {
                                    type: 'text',
                                    text: 'Zero-overhead client-side state machine engine designed for complex visual canvases and offline-first workflows.',
                                },
                            ],
                        },
                    ],
                },
                technologies: ['TypeScript', 'Proxy', 'Web Workers'],
                url: 'https://github.com/alexmorgan/micro-state',
            },
        ],
        certifications: [
            {
                id: crypto.randomUUID(),
                name: 'AWS Certified Solutions Architect',
                issuer: 'Amazon Web Services',
                issueDate: '2023-01',
                url: 'https://aws.amazon.com/verification',
            },
        ],
        achievements: [
            {
                id: crypto.randomUUID(),
                title: 'Author of Open Source Reactive Toolkit (10k+ GitHub stars)',
                date: '2022-11',
                description: null,
            },
        ],
        customSections: [],
        blocks: [
            { id: crypto.randomUUID(), type: 'header', title: 'Header', visible: true, order: 0 },
            { id: crypto.randomUUID(), type: 'summary', title: 'Summary', visible: true, order: 1 },
            { id: crypto.randomUUID(), type: 'experience', title: 'Experience', visible: true, order: 2 },
            { id: crypto.randomUUID(), type: 'education', title: 'Education', visible: true, order: 3 },
            { id: crypto.randomUUID(), type: 'skills', title: 'Skills', visible: true, order: 4 },
            { id: crypto.randomUUID(), type: 'projects', title: 'Projects', visible: true, order: 5 },
            { id: crypto.randomUUID(), type: 'certifications', title: 'Certifications', visible: true, order: 6 },
            { id: crypto.randomUUID(), type: 'achievements', title: 'Achievements', visible: true, order: 7 },
        ],
        settings: defaultSettings,
    };
}
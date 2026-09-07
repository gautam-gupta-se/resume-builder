import { create } from 'zustand';
import { type JSONContent } from '@tiptap/react';
import {
    Resume,
    Profile,
    ExperienceItem,
    EducationItem,
    SkillCategory,
    ProjectItem,
    CertificationItem,
    AchievementItem,
    CustomSection,
    ResumeSettings,
    ResumeBlock,
} from './resume.types';
import { createDefaultResume } from './resume.defaults';

export type SaveStatus = 'saved' | 'saving' | 'unsaved';

interface HistoryState {
    past: Resume[];
    future: Resume[];
}

interface ResumeStoreState {
    resume: Resume;
    saveStatus: SaveStatus;
    history: HistoryState;

    // Lifecycle Actions
    setResume: (resume: Resume) => void;
    resetResume: () => void;
    setSaveStatus: (status: SaveStatus) => void;

    // History Actions
    undo: () => void;
    redo: () => void;

    // Mutation Actions
    updateTitle: (title: string) => void;
    updateProfile: (profile: Partial<Profile>) => void;
    updateSummary: (summary: JSONContent | null) => void;

    // Experience
    addExperience: (item: Omit<ExperienceItem, 'id'>) => void;
    updateExperience: (id: string, item: Partial<ExperienceItem>) => void;
    deleteExperience: (id: string) => void;

    // Education
    addEducation: (item: Omit<EducationItem, 'id'>) => void;
    updateEducation: (id: string, item: Partial<EducationItem>) => void;
    deleteEducation: (id: string) => void;

    // Skills
    addSkillCategory: (category: Omit<SkillCategory, 'id'>) => void;
    updateSkillCategory: (id: string, category: Partial<SkillCategory>) => void;
    deleteSkillCategory: (id: string) => void;

    // Projects
    addProject: (item: Omit<ProjectItem, 'id'>) => void;
    updateProject: (id: string, item: Partial<ProjectItem>) => void;
    deleteProject: (id: string) => void;

    // Certifications
    addCertification: (item: Omit<CertificationItem, 'id'>) => void;
    updateCertification: (id: string, item: Partial<CertificationItem>) => void;
    deleteCertification: (id: string) => void;

    // Achievements
    addAchievement: (item: Omit<AchievementItem, 'id'>) => void;
    updateAchievement: (id: string, item: Partial<AchievementItem>) => void;
    deleteAchievement: (id: string) => void;

    // Custom Sections
    addCustomSection: (title: string) => void;
    updateCustomSection: (id: string, section: Partial<CustomSection>) => void;
    deleteCustomSection: (id: string) => void;

    // Blocks
    reorderBlocks: (activeId: string, overId: string) => void;
    toggleBlockVisibility: (id: string) => void;
    updateBlockOrderDirectly: (blocks: ResumeBlock[]) => void;

    // Settings
    updateSettings: (settings: Partial<ResumeSettings>) => void;
}

function pushHistory(current: Resume, history: HistoryState): HistoryState {
    const past = [...history.past, current].slice(-30);
    return { past, future: [] };
}

export const useResumeStore = create<ResumeStoreState>((set) => ({
    resume: createDefaultResume(),
    saveStatus: 'saved',
    history: { past: [], future: [] },

    setResume: (resume) =>
        set({
            resume,
            saveStatus: 'saved',
            history: { past: [], future: [] },
        }),

    resetResume: () =>
        set((state) => ({
            resume: createDefaultResume(),
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    setSaveStatus: (status) => set({ saveStatus: status }),

    undo: () =>
        set((state) => {
            if (state.history.past.length === 0) return state;
            const previous = state.history.past[state.history.past.length - 1];
            if (!previous) return state;
            const newPast = state.history.past.slice(0, state.history.past.length - 1);
            return {
                resume: previous,
                saveStatus: 'unsaved',
                history: {
                    past: newPast,
                    future: [state.resume, ...state.history.future],
                },
            };
        }),

    redo: () =>
        set((state) => {
            if (state.history.future.length === 0) return state;
            const next = state.history.future[0];
            if (!next) return state;
            const newFuture = state.history.future.slice(1);
            return {
                resume: next,
                saveStatus: 'unsaved',
                history: {
                    past: [...state.history.past, state.resume],
                    future: newFuture,
                },
            };
        }),

    updateTitle: (title) =>
        set((state) => ({
            resume: {
                ...state.resume,
                title,
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    updateProfile: (profile) =>
        set((state) => ({
            resume: {
                ...state.resume,
                profile: { ...state.resume.profile, ...profile },
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    updateSummary: (summary) =>
        set((state) => ({
            resume: {
                ...state.resume,
                summary,
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    addExperience: (item) =>
        set((state) => ({
            resume: {
                ...state.resume,
                experience: [...state.resume.experience, { ...item, id: crypto.randomUUID() }],
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    updateExperience: (id, item) =>
        set((state) => ({
            resume: {
                ...state.resume,
                experience: state.resume.experience.map((exp) =>
                    exp.id === id ? { ...exp, ...item } : exp
                ),
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    deleteExperience: (id) =>
        set((state) => ({
            resume: {
                ...state.resume,
                experience: state.resume.experience.filter((exp) => exp.id !== id),
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    addEducation: (item) =>
        set((state) => ({
            resume: {
                ...state.resume,
                education: [...state.resume.education, { ...item, id: crypto.randomUUID() }],
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    updateEducation: (id, item) =>
        set((state) => ({
            resume: {
                ...state.resume,
                education: state.resume.education.map((edu) =>
                    edu.id === id ? { ...edu, ...item } : edu
                ),
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    deleteEducation: (id) =>
        set((state) => ({
            resume: {
                ...state.resume,
                education: state.resume.education.filter((edu) => edu.id !== id),
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    addSkillCategory: (category) =>
        set((state) => ({
            resume: {
                ...state.resume,
                skills: [...state.resume.skills, { ...category, id: crypto.randomUUID() }],
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    updateSkillCategory: (id, category) =>
        set((state) => ({
            resume: {
                ...state.resume,
                skills: state.resume.skills.map((cat) =>
                    cat.id === id ? { ...cat, ...category } : cat
                ),
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    deleteSkillCategory: (id) =>
        set((state) => ({
            resume: {
                ...state.resume,
                skills: state.resume.skills.filter((cat) => cat.id !== id),
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    addProject: (item) =>
        set((state) => ({
            resume: {
                ...state.resume,
                projects: [...state.resume.projects, { ...item, id: crypto.randomUUID() }],
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    updateProject: (id, item) =>
        set((state) => ({
            resume: {
                ...state.resume,
                projects: state.resume.projects.map((proj) =>
                    proj.id === id ? { ...proj, ...item } : proj
                ),
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    deleteProject: (id) =>
        set((state) => ({
            resume: {
                ...state.resume,
                projects: state.resume.projects.filter((proj) => proj.id !== id),
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    addCertification: (item) =>
        set((state) => ({
            resume: {
                ...state.resume,
                certifications: [...state.resume.certifications, { ...item, id: crypto.randomUUID() }],
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    updateCertification: (id, item) =>
        set((state) => ({
            resume: {
                ...state.resume,
                certifications: state.resume.certifications.map((cert) =>
                    cert.id === id ? { ...cert, ...item } : cert
                ),
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    deleteCertification: (id) =>
        set((state) => ({
            resume: {
                ...state.resume,
                certifications: state.resume.certifications.filter((cert) => cert.id !== id),
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    addAchievement: (item) =>
        set((state) => ({
            resume: {
                ...state.resume,
                achievements: [...state.resume.achievements, { ...item, id: crypto.randomUUID() }],
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    updateAchievement: (id, item) =>
        set((state) => ({
            resume: {
                ...state.resume,
                achievements: state.resume.achievements.map((ach) =>
                    ach.id === id ? { ...ach, ...item } : ach
                ),
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    deleteAchievement: (id) =>
        set((state) => ({
            resume: {
                ...state.resume,
                achievements: state.resume.achievements.filter((ach) => ach.id !== id),
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    addCustomSection: (title) =>
        set((state) => {
            const blockId = crypto.randomUUID();
            const customSectionId = crypto.randomUUID();
            const newBlock: ResumeBlock = {
                id: blockId,
                type: 'custom',
                title,
                visible: true,
                order: state.resume.blocks.length,
            };
            const newCustomSection: CustomSection = {
                id: customSectionId,
                blockId,
                title,
                items: [],
            };
            return {
                resume: {
                    ...state.resume,
                    blocks: [...state.resume.blocks, newBlock],
                    customSections: [...state.resume.customSections, newCustomSection],
                    metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
                },
                saveStatus: 'unsaved',
                history: pushHistory(state.resume, state.history),
            };
        }),

    updateCustomSection: (id, section) =>
        set((state) => ({
            resume: {
                ...state.resume,
                customSections: state.resume.customSections.map((sec) =>
                    sec.id === id ? { ...sec, ...section } : sec
                ),
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    deleteCustomSection: (id) =>
        set((state) => {
            const target = state.resume.customSections.find((s) => s.id === id);
            if (!target) return state;
            return {
                resume: {
                    ...state.resume,
                    blocks: state.resume.blocks.filter((b) => b.id !== target.blockId),
                    customSections: state.resume.customSections.filter((s) => s.id !== id),
                    metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
                },
                saveStatus: 'unsaved',
                history: pushHistory(state.resume, state.history),
            };
        }),

    reorderBlocks: (activeId, overId) =>
        set((state) => {
            const oldIndex = state.resume.blocks.findIndex((b) => b.id === activeId);
            const newIndex = state.resume.blocks.findIndex((b) => b.id === overId);
            if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) return state;

            const newBlocks = [...state.resume.blocks];
            const [movedItem] = newBlocks.splice(oldIndex, 1);
            if (!movedItem) return state;
            newBlocks.splice(newIndex, 0, movedItem);

            const reordered = newBlocks.map((block, index) => ({
                ...block,
                order: index,
            }));

            return {
                resume: {
                    ...state.resume,
                    blocks: reordered,
                    metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
                },
                saveStatus: 'unsaved',
                history: pushHistory(state.resume, state.history),
            };
        }),

    toggleBlockVisibility: (id) =>
        set((state) => ({
            resume: {
                ...state.resume,
                blocks: state.resume.blocks.map((block) =>
                    block.id === id ? { ...block, visible: !block.visible } : block
                ),
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    updateBlockOrderDirectly: (blocks) =>
        set((state) => ({
            resume: {
                ...state.resume,
                blocks,
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),

    updateSettings: (settings) =>
        set((state) => ({
            resume: {
                ...state.resume,
                settings: { ...state.resume.settings, ...settings },
                metadata: { ...state.resume.metadata, updatedAt: new Date().toISOString() },
            },
            saveStatus: 'unsaved',
            history: pushHistory(state.resume, state.history),
        })),
}));
import { Resume, ResumeSummary } from '@/features/resume/resume.types';

export interface ResumePersistence {
    save(resume: Resume): Promise<void>;
    load(id: string): Promise<Resume | null>;
    delete(id: string): Promise<void>;
    list(): Promise<ResumeSummary[]>;
}
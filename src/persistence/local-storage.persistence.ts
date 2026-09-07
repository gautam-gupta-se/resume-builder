import { Resume, ResumeSummary } from '@/features/resume/resume.types';
import { ResumePersistence } from './persistence.interface';

const INDEX_KEY = 'resume:index';
const RESUME_PREFIX = 'resume:';

export class LocalStoragePersistence implements ResumePersistence {
    async list(): Promise<ResumeSummary[]> {
        try {
            const raw = localStorage.getItem(INDEX_KEY);
            if (!raw) return [];
            return JSON.parse(raw) as ResumeSummary[];
        } catch {
            return [];
        }
    }

    async load(id: string): Promise<Resume | null> {
        try {
            const raw = localStorage.getItem(`${RESUME_PREFIX}${id}`);
            if (!raw) return null;
            return JSON.parse(raw) as Resume;
        } catch {
            return null;
        }
    }

    async save(resume: Resume): Promise<void> {
        const key = `${RESUME_PREFIX}${resume.id}`;
        localStorage.setItem(key, JSON.stringify(resume));

        const index = await this.list();
        const existingIdx = index.findIndex((item) => item.id === resume.id);
        const summary: ResumeSummary = {
            id: resume.id,
            title: resume.title,
            updatedAt: resume.metadata.updatedAt,
        };

        let nextIndex: ResumeSummary[];
        if (existingIdx >= 0) {
            nextIndex = [...index];
            nextIndex[existingIdx] = summary;
        } else {
            nextIndex = [summary, ...index];
        }

        localStorage.setItem(INDEX_KEY, JSON.stringify(nextIndex));
    }

    async delete(id: string): Promise<void> {
        localStorage.removeItem(`${RESUME_PREFIX}${id}`);
        const index = await this.list();
        const filtered = index.filter((item) => item.id !== id);
        localStorage.setItem(INDEX_KEY, JSON.stringify(filtered));
    }
}
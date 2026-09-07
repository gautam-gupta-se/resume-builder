import { Resume } from './resume.types';

export function validateAndMigrateResume(raw: unknown): Resume {
    if (typeof raw !== 'object' || raw === null) {
        throw new Error('Invalid file format: JSON root must be an object.');
    }

    const candidate = raw as Partial<Resume>;

    if (!candidate.schemaVersion || typeof candidate.schemaVersion !== 'number') {
        throw new Error('Schema validation failed: missing schemaVersion.');
    }

    if (!candidate.profile || typeof candidate.profile.fullName !== 'string') {
        throw new Error('Schema validation failed: incomplete profile section.');
    }

    if (!Array.isArray(candidate.blocks)) {
        throw new Error('Schema validation failed: missing blocks layout.');
    }

    // Schema Migration pipeline
    if (candidate.schemaVersion === 1) {
        // Current latest version
        return candidate as Resume;
    }

    throw new Error(`Unsupported schema version: ${candidate.schemaVersion}`);
}
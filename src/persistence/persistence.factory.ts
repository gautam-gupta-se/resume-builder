import { ResumePersistence } from './persistence.interface';
import { LocalStoragePersistence } from './local-storage.persistence';

let instance: ResumePersistence | null = null;

export function getPersistenceService(): ResumePersistence {
    if (!instance) {
        instance = new LocalStoragePersistence();
    }
    return instance;
}

export function setPersistenceService(service: ResumePersistence): void {
    instance = service;
}
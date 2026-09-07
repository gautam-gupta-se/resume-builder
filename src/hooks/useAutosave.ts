import { useEffect, useRef } from 'react';
import { useResumeStore } from '@/features/resume/resume.store';
import { getPersistenceService } from '@/persistence/persistence.factory';

export function useAutosave(debounceMs = 800) {
    const resume = useResumeStore((state) => state.resume);
    const saveStatus = useResumeStore((state) => state.saveStatus);
    const setSaveStatus = useResumeStore((state) => state.setSaveStatus);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        if (saveStatus !== 'unsaved') return;

        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }

        timerRef.current = setTimeout(async () => {
            setSaveStatus('saving');
            try {
                await getPersistenceService().save(resume);
                setSaveStatus('saved');
            } catch (err) {
                console.error('Autosave failure', err);
                setSaveStatus('unsaved');
            }
        }, debounceMs);

        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
        };
    }, [resume, saveStatus, debounceMs, setSaveStatus]);
}
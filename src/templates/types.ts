import { ComponentType } from 'react';
import { Resume } from '@/features/resume/resume.types';

export interface TemplateProps {
    resume: Resume;
}

export type ResumeTemplateComponent = ComponentType<TemplateProps>;

export interface TemplateDescriptor {
    id: string;
    name: string;
    thumbnail: string;
    component: ResumeTemplateComponent;
}
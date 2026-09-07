import { ModernTemplate } from './modern/ModernTemplate';
import { TemplateDescriptor, ResumeTemplateComponent } from './types';

export const TEMPLATE_REGISTRY: Record<string, TemplateDescriptor> = {
    modern: {
        id: 'modern',
        name: 'Modern Executive',
        thumbnail: '/templates/modern.png',
        component: ModernTemplate,
    },
};

export function getTemplate(templateId: string): ResumeTemplateComponent {
    const descriptor = TEMPLATE_REGISTRY[templateId];
    return descriptor ? descriptor.component : ModernTemplate;
}
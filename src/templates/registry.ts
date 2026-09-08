import { ModernTemplate } from './modern/ModernTemplate';
import { TemplateDescriptor, ResumeTemplateComponent } from './types';
import { ClassicTemplate } from './classic/ClassicTemplate';
export const TEMPLATE_REGISTRY: Record<string, TemplateDescriptor> = {
    modern: {
        id: 'modern',
        name: 'Modern Executive',
        thumbnail: '/templates/modern.png',
        component: ModernTemplate,
    },
    classic: {
        id: 'classic',
        name: 'Classic Serif',
        thumbnail: 'Traditional centered header with heavy border divides',
        component: ClassicTemplate,
    },
};

export function getTemplate(templateId: string): ResumeTemplateComponent {
    const descriptor = TEMPLATE_REGISTRY[templateId];
    return descriptor ? descriptor.component : ModernTemplate;
}
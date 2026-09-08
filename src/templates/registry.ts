import { ModernTemplate } from './modern/ModernTemplate';
import { TemplateDescriptor, ResumeTemplateComponent } from './types';
import { ClassicTemplate } from './classic/ClassicTemplate';
import {SplitSidebarTemplate} from "@/templates/split-sidebar/SplitSidebarTemplate";
import {AtsEnterpriseTemplate} from "@/templates/ats-enterprise/AtsEnterpriseTemplate";
import {FaangLinearTemplate} from "@/templates/faang-linear/FaangLinearTemplate";
import {TechMatrixTemplate} from "@/templates/tech-matrix/TechMatrixTemplate";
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
    'split-sidebar': {
        id: 'split-sidebar',
        name: 'Split Sidebar',
        thumbnail: 'Two-column layout with vertical accent bar and left metadata rail',
        component: SplitSidebarTemplate,
    },
    'ats-enterprise': {
        id: 'ats-enterprise',
        name: 'Enterprise ATS Technical',
        thumbnail: 'Standard single-column technical resume layout with ruled dividing lines',
        component: AtsEnterpriseTemplate,
    },
    'faang-linear':{
        id: 'faang-linear',
        name: 'faang-linear',
        thumbnail: 'Standard single-column technical resume layout with ruled dividing lines',
        component: FaangLinearTemplate,
    },
    'tech-matrix':{
        id: 'tech-matrix',
        name: 'tech-matrix',
        thumbnail: 'Standard single-column technical resume layout with ruled dividing lines',
        component: TechMatrixTemplate
    }
};

export function getTemplate(templateId: string): ResumeTemplateComponent {
    const descriptor = TEMPLATE_REGISTRY[templateId];
    return descriptor ? descriptor.component : ModernTemplate;
}
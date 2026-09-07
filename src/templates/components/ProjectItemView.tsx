import React from 'react';
import { ProjectItem } from '@/features/resume/resume.types';
import { RichTextRenderer } from './RichTextRenderer';
import { ExternalLink } from 'lucide-react';

export const ProjectItemView: React.FC<{ item: ProjectItem; primaryColor: string }> = ({
                                                                                           item,
                                                                                           primaryColor,
                                                                                       }) => {
    return (
        <div className="space-y-1 break-inside-avoid">
            <div className="flex justify-between items-baseline">
                <div className="flex items-center gap-1.5 font-semibold text-slate-800">
                    <span>{item.name}</span>
                    {item.url && (
                        <a
                            href={item.url}
                            target="_blank"
                            rel="noreferrer"
                            style={{ color: primaryColor }}
                            className="inline-flex items-center"
                        >
                            <ExternalLink className="w-3 h-3" />
                        </a>
                    )}
                </div>
                {item.technologies.length > 0 && (
                    <span className="text-xs text-slate-500">{item.technologies.join(', ')}</span>
                )}
            </div>
            {item.description && <RichTextRenderer content={item.description} />}
        </div>
    );
};
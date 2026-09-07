import React from 'react';
import { ExperienceItem } from '@/features/resume/resume.types';
import { RichTextRenderer } from './RichTextRenderer';

export const ExperienceItemView: React.FC<{ item: ExperienceItem }> = ({ item }) => {
    return (
        <div className="space-y-1 break-inside-avoid">
            <div className="flex justify-between items-baseline">
                <span className="font-semibold text-slate-800">{item.position}</span>
                <span className="text-xs text-slate-500 whitespace-nowrap">
          {item.startDate} — {item.current ? 'Present' : item.endDate}
        </span>
            </div>
            <div className="flex justify-between items-baseline text-xs text-slate-600">
                <span className="font-medium">{item.company}</span>
                {item.location && <span>{item.location}</span>}
            </div>
            {item.description && <RichTextRenderer content={item.description} />}
        </div>
    );
};
import React from 'react';
import { EducationItem } from '@/features/resume/resume.types';
import { RichTextRenderer } from './RichTextRenderer';

export const EducationItemView: React.FC<{ item: EducationItem }> = ({ item }) => {
    return (
        <div className="space-y-0.5 break-inside-avoid">
            <div className="flex justify-between items-baseline">
                <span className="font-semibold text-slate-800">{item.institution}</span>
                <span className="text-xs text-slate-500 whitespace-nowrap">
          {item.startDate} — {item.endDate}
        </span>
            </div>
            <div className="text-xs text-slate-600">
                {item.degree} {item.field && `in ${item.field}`}
            </div>
            {item.description && <RichTextRenderer content={item.description} />}
        </div>
    );
};
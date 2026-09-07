import React from 'react';
import { SkillCategory } from '@/features/resume/resume.types';

export const SkillListView: React.FC<{ categories: SkillCategory[]; primaryColor: string }> = ({
                                                                                                   categories,
                                                                                               }) => {
    return (
        <div className="space-y-1.5 text-xs">
            {categories.map((cat) => (
                <div key={cat.id} className="flex gap-2">
                    <span className="font-semibold text-slate-700 min-w-[120px]">{cat.name}:</span>
                    <span className="text-slate-600">{cat.skills.map((s) => s.name).join(', ')}</span>
                </div>
            ))}
        </div>
    );
};
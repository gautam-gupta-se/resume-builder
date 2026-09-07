import React from 'react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
} from '@dnd-kit/core';
import {
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useResumeStore } from '@/features/resume/resume.store';
import { ResumeBlock } from '@/features/resume/resume.types';
import { GripVertical, Eye, EyeOff } from 'lucide-react';
import { cn } from '@/utils/cn';

interface SortableItemProps {
    block: ResumeBlock;
    onToggle: (id: string) => void;
}

const SortableBlockItem: React.FC<SortableItemProps> = ({ block, onToggle }) => {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
        id: block.id,
    });

    const style: React.CSSProperties = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 50 : undefined,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={cn(
                'flex items-center justify-between px-3 py-2.5 bg-white border border-slate-200 rounded-lg shadow-sm',
                isDragging && 'opacity-60 shadow-lg border-blue-400 ring-2 ring-blue-500/20'
            )}
        >
            <div className="flex items-center gap-3">
                <button
                    {...attributes}
                    {...listeners}
                    className="p-1 text-slate-400 hover:text-slate-600 cursor-grab active:cursor-grabbing"
                    aria-label="Drag handle"
                >
                    <GripVertical className="w-4 h-4" />
                </button>
                <span className="text-sm font-semibold text-slate-700">{block.title}</span>
            </div>

            <button
                onClick={() => onToggle(block.id)}
                className="text-slate-400 hover:text-slate-600 p-1"
                aria-label={block.visible ? 'Hide section' : 'Show section'}
            >
                {block.visible ? <Eye className="w-4 h-4 text-slate-500" /> : <EyeOff className="w-4 h-4 text-amber-500" />}
            </button>
        </div>
    );
};

export const BlockOrderManager: React.FC = () => {
    const blocks = useResumeStore((state) => state.resume.blocks);
    const reorderBlocks = useResumeStore((state) => state.reorderBlocks);
    const toggleBlockVisibility = useResumeStore((state) => state.toggleBlockVisibility);

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const sortedBlocks = [...blocks].sort((a, b) => a.order - b.order);

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (over && active.id !== over.id) {
            reorderBlocks(String(active.id), String(over.id));
        }
    };

    return (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={sortedBlocks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-2">
                    {sortedBlocks.map((block) => (
                        <SortableBlockItem key={block.id} block={block} onToggle={toggleBlockVisibility} />
                    ))}
                </div>
            </SortableContext>
        </DndContext>
    );
};
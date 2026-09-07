import React, { useEffect } from 'react';
import { useEditor, EditorContent, type JSONContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Link from '@tiptap/extension-link';
import { Bold, Italic, Underline as UnderlineIcon, List, ListOrdered, Link as LinkIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

interface RichTextEditorProps {
    value: JSONContent | null;
    onChange: (value: JSONContent) => void;
    placeholder?: string;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange }) => {
    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                bulletList: { keepMarks: true, keepAttributes: false },
                orderedList: { keepMarks: true, keepAttributes: false },
            }),
            Underline,
            Link.configure({
                openOnClick: false,
                HTMLAttributes: {
                    class: 'text-blue-600 underline',
                },
            }),
        ],
        content: value || { type: 'doc', content: [] },
        editorProps: {
            attributes: {
                class:
                    'prose prose-sm max-w-none px-3 py-2 min-h-[90px] focus:outline-none text-slate-800 text-sm leading-relaxed',
            },
        },
        onUpdate: ({ editor: currentEditor }) => {
            onChange(currentEditor.getJSON());
        },
    });

    useEffect(() => {
        if (!editor || !value) return;
        const currentJson = JSON.stringify(editor.getJSON());
        const incomingJson = JSON.stringify(value);
        if (currentJson !== incomingJson) {
            editor.commands.setContent(value);
        }
    }, [value, editor]);

    if (!editor) return null;

    const setLink = () => {
        const previousUrl = editor.getAttributes('link').href;
        const url = window.prompt('URL', previousUrl);
        if (url === null) return;
        if (url === '') {
            editor.chain().focus().extendMarkRange('link').unsetLink().run();
            return;
        }
        editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
    };

    return (
        <div className="border border-slate-300 rounded-md overflow-hidden bg-white focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition">
            <div className="flex items-center gap-0.5 px-2 py-1 bg-slate-50 border-b border-slate-200">
                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    className={cn(
                        'p-1.5 rounded hover:bg-slate-200 text-slate-700 transition',
                        editor.isActive('bold') && 'bg-slate-200 text-blue-600'
                    )}
                    aria-label="Bold"
                >
                    <Bold className="w-3.5 h-3.5" />
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    className={cn(
                        'p-1.5 rounded hover:bg-slate-200 text-slate-700 transition',
                        editor.isActive('italic') && 'bg-slate-200 text-blue-600'
                    )}
                    aria-label="Italic"
                >
                    <Italic className="w-3.5 h-3.5" />
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleUnderline().run()}
                    className={cn(
                        'p-1.5 rounded hover:bg-slate-200 text-slate-700 transition',
                        editor.isActive('underline') && 'bg-slate-200 text-blue-600'
                    )}
                    aria-label="Underline"
                >
                    <UnderlineIcon className="w-3.5 h-3.5" />
                </button>

                <div className="h-4 w-px bg-slate-200 mx-1" />

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                    className={cn(
                        'p-1.5 rounded hover:bg-slate-200 text-slate-700 transition',
                        editor.isActive('bulletList') && 'bg-slate-200 text-blue-600'
                    )}
                    aria-label="Bullet List"
                >
                    <List className="w-3.5 h-3.5" />
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                    className={cn(
                        'p-1.5 rounded hover:bg-slate-200 text-slate-700 transition',
                        editor.isActive('orderedList') && 'bg-slate-200 text-blue-600'
                    )}
                    aria-label="Numbered List"
                >
                    <ListOrdered className="w-3.5 h-3.5" />
                </button>

                <button
                    type="button"
                    onClick={setLink}
                    className={cn(
                        'p-1.5 rounded hover:bg-slate-200 text-slate-700 transition',
                        editor.isActive('link') && 'bg-slate-200 text-blue-600'
                    )}
                    aria-label="Insert Link"
                >
                    <LinkIcon className="w-3.5 h-3.5" />
                </button>
            </div>

            <EditorContent editor={editor} />
        </div>
    );
};
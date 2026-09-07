import React from 'react';
import { type JSONContent } from '@tiptap/react';
import DOMPurify from 'dompurify';

interface RichTextRendererProps {
    content: JSONContent | null;
    className?: string;
}

function renderJsonNode(node: JSONContent): string {
    if (!node) return '';

    if (node.type === 'text') {
        let text = node.text || '';
        if (node.marks) {
            node.marks.forEach((mark) => {
                if (mark.type === 'bold') text = `<strong>${text}</strong>`;
                if (mark.type === 'italic') text = `<em>${text}</em>`;
                if (mark.type === 'underline') text = `<u>${text}</u>`;
                if (mark.type === 'link' && mark.attrs?.href) {
                    text = `<a href="${mark.attrs.href}" target="_blank" rel="noopener noreferrer">${text}</a>`;
                }
            });
        }
        return text;
    }

    const children = (node.content || []).map(renderJsonNode).join('');

    switch (node.type) {
        case 'doc':
            return children;
        case 'paragraph':
            return `<p>${children}</p>`;
        case 'bulletList':
            return `<ul>${children}</ul>`;
        case 'orderedList':
            return `<ol>${children}</ol>`;
        case 'listItem':
            return `<li>${children}</li>`;
        default:
            return children;
    }
}

export const RichTextRenderer: React.FC<RichTextRendererProps> = ({ content, className = '' }) => {
    if (!content) return null;

    const rawHtml = renderJsonNode(content);
    const sanitizedHtml = DOMPurify.sanitize(rawHtml, {
        ALLOWED_TAGS: ['p', 'strong', 'em', 'u', 'a', 'ul', 'ol', 'li', 'br'],
        ALLOWED_ATTR: ['href', 'target', 'rel'],
    });

    return (
        <div
            className={`prose prose-sm max-w-none text-inherit leading-relaxed [&>ul]:list-disc [&>ul]:pl-4 [&>ol]:list-decimal [&>ol]:pl-4 [&>p]:mb-1 ${className}`}
            dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
        />
    );
};
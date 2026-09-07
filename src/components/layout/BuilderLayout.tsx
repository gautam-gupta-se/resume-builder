import React, { useState, useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { useResumeStore } from '@/features/resume/resume.store';
import { useAutosave } from '@/hooks/useAutosave';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { Editor } from '../editor/Editor';
import { DesignPanel } from '../settings/DesignPanel';
import { PreviewPanel } from '../preview/PreviewPanel';
import { PrintableResume } from '../preview/PrintableResume';
import { ExportModal } from '../common/ExportModal';
import { DashboardModal } from '../common/DashboardModal';

export const BuilderLayout: React.FC = () => {
    useAutosave();

    const blocks = useResumeStore((state) => state.resume.blocks);
    const [activeSection, setActiveSection] = useState<string>(() => blocks[0]?.id || 'header');
    const [isDesignActive, setIsDesignActive] = useState<boolean>(false);
    const [isExportOpen, setIsExportOpen] = useState<boolean>(false);
    const [isDashboardOpen, setIsDashboardOpen] = useState<boolean>(false);

    const printRef = useRef<HTMLDivElement>(null);
    const handlePrint = useReactToPrint({
        contentRef: printRef,
        documentTitle: 'Resume',
    });

    return (
        <div className="flex flex-col h-screen w-screen overflow-hidden bg-white text-slate-900">
            <Header
                onOpenDashboard={() => setIsDashboardOpen(true)}
                onOpenExport={() => setIsExportOpen(true)}
                onPrint={() => handlePrint && handlePrint()}
            />

            <div className="flex flex-1 overflow-hidden">
                <Sidebar
                    activeSection={activeSection}
                    onSelectSection={(id) => {
                        setActiveSection(id);
                        setIsDesignActive(false);
                    }}
                    isDesignActive={isDesignActive}
                    onToggleDesign={() => setIsDesignActive((prev) => !prev)}
                />

                <main className="w-1/2 overflow-y-auto border-r border-slate-200 bg-slate-50/50">
                    {isDesignActive ? <DesignPanel /> : <Editor activeSectionId={activeSection} />}
                </main>

                <section className="w-1/2 flex flex-col bg-slate-200/50">
                    <PreviewPanel />
                </section>
            </div>

            <div style={{ display: 'none' }}>
                <PrintableResume ref={printRef} />
            </div>

            {isExportOpen && <ExportModal onClose={() => setIsExportOpen(false)} />}
            {isDashboardOpen && <DashboardModal onClose={() => setIsDashboardOpen(false)} />}
        </div>
    );
};
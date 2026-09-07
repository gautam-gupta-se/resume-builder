import React from 'react';
import { useResumeStore } from '@/features/resume/resume.store';
import { Plus, Trash2 } from 'lucide-react';

export const CertificationsEditor: React.FC = () => {
    const certifications = useResumeStore((state) => state.resume.certifications);
    const addCertification = useResumeStore((state) => state.addCertification);
    const updateCertification = useResumeStore((state) => state.updateCertification);
    const deleteCertification = useResumeStore((state) => state.deleteCertification);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold text-slate-800">Certifications</h2>
                    <p className="text-xs text-slate-500 mt-0.5">Industry credentials and specialized badges.</p>
                </div>
                <button
                    onClick={() =>
                        addCertification({
                            name: '',
                            issuer: '',
                            issueDate: '',
                            url: '',
                        })
                    }
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 text-xs font-semibold transition"
                >
                    <Plus className="w-3.5 h-3.5" /> Add Credential
                </button>
            </div>

            <div className="space-y-4">
                {certifications.map((cert, idx) => (
                    <div key={cert.id} className="p-4 border border-slate-200 rounded-lg bg-white space-y-3">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Credential #{idx + 1}
              </span>
                            <button
                                onClick={() => deleteCertification(cert.id)}
                                className="text-slate-400 hover:text-red-600 transition p-1"
                                aria-label="Remove certification"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Certification Name</label>
                                <input
                                    type="text"
                                    value={cert.name}
                                    onChange={(e) => updateCertification(cert.id, { name: e.target.value })}
                                    placeholder="AWS Solutions Architect"
                                    className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Issuer / Authority</label>
                                <input
                                    type="text"
                                    value={cert.issuer}
                                    onChange={(e) => updateCertification(cert.id, { issuer: e.target.value })}
                                    placeholder="Amazon Web Services"
                                    className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Date</label>
                                <input
                                    type="month"
                                    value={cert.issueDate}
                                    onChange={(e) => updateCertification(cert.id, { issueDate: e.target.value })}
                                    className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Verification URL</label>
                                <input
                                    type="url"
                                    value={cert.url}
                                    onChange={(e) => updateCertification(cert.id, { url: e.target.value })}
                                    placeholder="https://..."
                                    className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
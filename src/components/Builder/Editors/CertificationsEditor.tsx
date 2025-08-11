import React, { useState } from 'react';
import { Plus, Trash2, Award, ExternalLink } from 'lucide-react';
import { ResumeSection, useResume } from '../../../contexts/ResumeContext';

interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate: string;
  credentialId: string;
  credentialUrl: string;
  neverExpires: boolean;
  description: string;
}

interface CertificationsEditorProps {
  section: ResumeSection;
}

const CertificationsEditor: React.FC<CertificationsEditorProps> = ({ section }) => {
  const { updateSection } = useResume();
  const [certifications, setCertifications] = useState<Certification[]>(
    section.content.certifications || []
  );

  const addCertification = () => {
    const newCertification: Certification = {
      id: `cert-${Date.now()}`,
      name: '',
      issuer: '',
      issueDate: '',
      expiryDate: '',
      credentialId: '',
      credentialUrl: '',
      neverExpires: false,
      description: '',
    };
    
    const updatedCertifications = [...certifications, newCertification];
    setCertifications(updatedCertifications);
    updateSection(section.id, {
      content: { ...section.content, certifications: updatedCertifications }
    });
  };

  const removeCertification = (id: string) => {
    const updatedCertifications = certifications.filter(cert => cert.id !== id);
    setCertifications(updatedCertifications);
    updateSection(section.id, {
      content: { ...section.content, certifications: updatedCertifications }
    });
  };

  const updateCertification = (id: string, field: string, value: any) => {
    const updatedCertifications = certifications.map(cert =>
      cert.id === id ? { ...cert, [field]: value } : cert
    );
    setCertifications(updatedCertifications);
    updateSection(section.id, {
      content: { ...section.content, certifications: updatedCertifications }
    });
  };

  return (
    <div className="p-4 space-y-6">
      {certifications.map((certification) => (
        <div key={certification.id} className="border border-slate-200 rounded-lg p-4 space-y-4">
          <div className="flex justify-between items-start">
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-amber-600" />
              <h4 className="font-medium text-slate-900">Certification</h4>
            </div>
            <button
              onClick={() => removeCertification(certification.id)}
              className="p-1 text-slate-400 hover:text-red-600 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Certification Name *
              </label>
              <input
                type="text"
                value={certification.name}
                onChange={(e) => updateCertification(certification.id, 'name', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="AWS Certified Solutions Architect"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Issuing Organization *
              </label>
              <input
                type="text"
                value={certification.issuer}
                onChange={(e) => updateCertification(certification.id, 'issuer', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Amazon Web Services"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Issue Date
              </label>
              <input
                type="month"
                value={certification.issueDate}
                onChange={(e) => updateCertification(certification.id, 'issueDate', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Expiry Date
              </label>
              <div className="space-y-2">
                <input
                  type="month"
                  value={certification.expiryDate}
                  onChange={(e) => updateCertification(certification.id, 'expiryDate', e.target.value)}
                  disabled={certification.neverExpires}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
                />
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={certification.neverExpires}
                    onChange={(e) => updateCertification(certification.id, 'neverExpires', e.target.checked)}
                    className="rounded border-slate-300"
                  />
                  <span className="text-sm text-slate-700">Never expires</span>
                </label>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Credential ID
              </label>
              <input
                type="text"
                value={certification.credentialId}
                onChange={(e) => updateCertification(certification.id, 'credentialId', e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="ABC123DEF456"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Credential URL
              </label>
              <div className="relative">
                <input
                  type="url"
                  value={certification.credentialUrl}
                  onChange={(e) => updateCertification(certification.id, 'credentialUrl', e.target.value)}
                  className="w-full px-3 py-2 pr-8 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="https://credly.com/badges/..."
                />
                {certification.credentialUrl && (
                  <ExternalLink className="absolute right-2 top-2.5 w-4 h-4 text-slate-400" />
                )}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Description (Optional)
            </label>
            <textarea
              value={certification.description}
              onChange={(e) => updateCertification(certification.id, 'description', e.target.value)}
              rows={2}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Brief description of what this certification covers..."
            />
          </div>
        </div>
      ))}

      <button
        onClick={addCertification}
        className="w-full flex items-center justify-center space-x-2 py-3 border-2 border-dashed border-slate-300 rounded-lg text-slate-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
      >
        <Plus className="w-4 h-4" />
        <span>Add Certification</span>
      </button>
    </div>
  );
};

export default CertificationsEditor;
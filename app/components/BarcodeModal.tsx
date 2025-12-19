'use client';

import { X, Download, Printer } from 'lucide-react';

interface BarcodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  sku: string;
}

export default function BarcodeModal({ isOpen, onClose, productName, sku }: BarcodeModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div style={{ backgroundColor: 'var(--card-bg)' }} className="relative rounded-xl w-full max-w-md mx-4 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div style={{ borderColor: 'var(--card-border)' }} className="flex items-center justify-between px-6 py-4 border-b">
          <h3 style={{ color: 'var(--text-primary)' }} className="font-semibold font-display">Product Barcode</h3>
          <button
            onClick={onClose}
            style={{ color: 'var(--text-muted)' }}
            className="p-1.5 rounded-lg transition-colors"
          >
            <X size={18} />
          </button>
        </div>
        
        <div className="p-6">
          <div className="text-center mb-4">
            <p style={{ color: 'var(--text-secondary)' }} className="text-sm line-clamp-2 mb-1">{productName}</p>
            <p style={{ color: 'var(--text-muted)' }} className="text-xs">SKU: {sku}</p>
          </div>

          {/* QR Code Placeholder */}
          <div className="flex justify-center mb-6">
            <div style={{ backgroundColor: 'var(--section-bg)', borderColor: 'var(--card-border)' }} className="w-48 h-48 border-2 border-dashed rounded-lg flex items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                className="w-40 h-40"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* QR Code Pattern */}
                <rect x="5" y="5" width="25" height="25" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
                <rect x="10" y="10" width="15" height="15" fill="currentColor" style={{ color: 'var(--card-bg)' }} />
                <rect x="13" y="13" width="9" height="9" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
                
                <rect x="70" y="5" width="25" height="25" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
                <rect x="75" y="10" width="15" height="15" fill="currentColor" style={{ color: 'var(--card-bg)' }} />
                <rect x="78" y="13" width="9" height="9" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
                
                <rect x="5" y="70" width="25" height="25" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
                <rect x="10" y="75" width="15" height="15" fill="currentColor" style={{ color: 'var(--card-bg)' }} />
                <rect x="13" y="78" width="9" height="9" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
                
                {/* Data Pattern */}
                <rect x="35" y="5" width="5" height="5" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
                <rect x="45" y="5" width="5" height="5" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
                <rect x="55" y="5" width="5" height="5" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
                <rect x="35" y="15" width="5" height="5" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
                <rect x="50" y="15" width="5" height="5" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
                <rect x="60" y="15" width="5" height="5" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
                <rect x="40" y="25" width="5" height="5" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
                <rect x="55" y="25" width="5" height="5" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
                
                <rect x="35" y="35" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--text-primary)' }} />
                <rect x="45" y="45" width="10" height="10" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
                
                <rect x="70" y="70" width="5" height="5" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
                <rect x="80" y="75" width="5" height="5" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
                <rect x="90" y="70" width="5" height="5" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
                <rect x="75" y="85" width="5" height="5" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
                <rect x="85" y="90" width="5" height="5" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
                <rect x="90" y="80" width="5" height="5" fill="currentColor" style={{ color: 'var(--text-primary)' }} />
              </svg>
            </div>
          </div>

          <div className="flex gap-3">
            <button style={{ color: 'var(--text-secondary)', borderColor: 'var(--card-border)' }} className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm border rounded-lg transition-colors">
              <Download size={16} />
              Download
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm bg-[#2563EB] text-white rounded-lg transition-colors">
              <Printer size={16} />
              Print
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

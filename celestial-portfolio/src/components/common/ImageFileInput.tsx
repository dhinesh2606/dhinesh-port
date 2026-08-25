import React, { useState, useRef } from 'react';
import { Upload, Link, Check, Image as ImageIcon, Sparkles } from 'lucide-react';
import { processImageFile } from '../../lib/imageUtils';
import { usePortfolio } from '../../context/PortfolioContext';

interface ImageFileInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  aspectRatioClass?: string;
  maxDimension?: number;
}

export const ImageFileInput: React.FC<ImageFileInputProps> = ({
  label,
  value,
  onChange,
  placeholder = 'https://images.unsplash.com/...',
  aspectRatioClass = 'h-28',
  maxDimension = 1200,
}) => {
  const { currentPreset, addToast } = usePortfolio();
  const [mode, setMode] = useState<'file' | 'url'>('file');
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    if (!file.type.startsWith('image/')) {
      addToast('Please select a valid image file', 'error');
      return;
    }

    try {
      setIsProcessing(true);
      const res = await processImageFile(file, maxDimension, 0.88);
      onChange(res.dataUrl);
      addToast(`Uploaded "${file.name}" (${res.fileSizeKb} KB)`, 'success');
    } catch (err: any) {
      addToast(err.message || 'Error reading image file', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="font-mono font-semibold uppercase text-slate-500 text-[11px] flex items-center gap-1.5">
          <ImageIcon className="w-3.5 h-3.5" style={{ color: currentPreset.hex }} />
          <span>{label}</span>
        </label>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setMode('file')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold transition-all ${
              mode === 'file'
                ? 'bg-slate-900 text-white dark:bg-slate-700'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            File Upload (`type=file`)
          </button>
          <button
            type="button"
            onClick={() => setMode('url')}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold transition-all ${
              mode === 'url'
                ? 'bg-slate-900 text-white dark:bg-slate-700'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Direct URL
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        {/* Preview Thumbnail */}
        <div className={`sm:col-span-4 rounded-xl overflow-hidden bg-slate-950 border border-slate-300 dark:border-slate-800 relative group ${aspectRatioClass}`}>
          {value ? (
            <img
              src={value}
              alt="Preview"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80';
              }}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-600 dark:text-slate-500 text-[10px]">
              <ImageIcon className="w-5 h-5 mb-1 opacity-50" />
              <span>No image selected</span>
            </div>
          )}
          {value && (
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-2.5 py-1 rounded-lg bg-white/90 text-slate-900 text-[10px] font-bold"
              >
                Change
              </button>
            </div>
          )}
        </div>

        {/* Input area */}
        <div className="sm:col-span-8 space-y-2">
          {mode === 'file' ? (
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 bg-slate-100 dark:bg-slate-900/60 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-all cursor-pointer"
              >
                <Upload className={`w-4 h-4 ${isProcessing ? 'animate-bounce' : ''}`} style={{ color: currentPreset.hex }} />
                <span>{isProcessing ? 'Processing File...' : 'Select / Upload Image from Device'}</span>
              </button>
            </div>
          ) : (
            <div className="relative">
              <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white font-mono focus:outline-none focus:border-cyan-500"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

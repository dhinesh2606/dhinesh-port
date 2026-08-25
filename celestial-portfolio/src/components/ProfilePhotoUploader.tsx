import React, { useState, useRef } from 'react';
import {
  Upload,
  Image as ImageIcon,
  Link,
  Sparkles,
  Trash2,
  CheckCircle2,
  AlertCircle,
  FileImage,
  RefreshCw,
  Camera,
} from 'lucide-react';
import { processImageFile, SAMPLE_AVATARS, ProcessedImageResult } from '../lib/imageUtils';
import { usePortfolio } from '../context/PortfolioContext';

interface ProfilePhotoUploaderProps {
  currentPhotoUrl: string;
  onPhotoChange: (newUrl: string) => void;
  userName?: string;
}

type PhotoMode = 'file' | 'url' | 'presets';

export const ProfilePhotoUploader: React.FC<ProfilePhotoUploaderProps> = ({
  currentPhotoUrl,
  onPhotoChange,
  userName = 'Profile',
}) => {
  const { currentPreset, addToast } = usePortfolio();
  const [mode, setMode] = useState<PhotoMode>('file');
  const [urlInput, setUrlInput] = useState(currentPhotoUrl);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastUploadedMeta, setLastUploadedMeta] = useState<ProcessedImageResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle local file selection
  const handleFileSelect = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      addToast('Please select a valid image file (PNG, JPG, WEBP, GIF, SVG).', 'error');
      return;
    }

    try {
      setIsProcessing(true);
      const result = await processImageFile(file, 800, 0.9);
      onPhotoChange(result.dataUrl);
      setLastUploadedMeta(result);
      setUrlInput(result.dataUrl.substring(0, 40) + '... (embedded image)');
      addToast(`Profile photo updated successfully from "${file.name}"!`, 'success');
    } catch (err: any) {
      addToast(err.message || 'Failed to process selected image file.', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleApplyUrl = () => {
    if (!urlInput.trim()) {
      addToast('Please provide a valid image URL.', 'error');
      return;
    }
    onPhotoChange(urlInput.trim());
    setLastUploadedMeta(null);
    addToast('Profile avatar URL updated!', 'success');
  };

  const handleSelectPreset = (presetUrl: string, presetName: string) => {
    onPhotoChange(presetUrl);
    setUrlInput(presetUrl);
    setLastUploadedMeta(null);
    addToast(`Applied "${presetName}" as profile photo!`, 'success');
  };

  const handleResetDefault = () => {
    const defaultUrl = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';
    onPhotoChange(defaultUrl);
    setUrlInput(defaultUrl);
    setLastUploadedMeta(null);
    addToast('Profile photo reset to default.', 'info');
  };

  return (
    <div
      id="profile-photo-uploader-box"
      className="p-5 sm:p-6 rounded-3xl bg-slate-50 dark:bg-[#070a18] border border-slate-200 dark:border-slate-800/90 shadow-sm space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div
            className="p-2.5 rounded-2xl border"
            style={{
              backgroundColor: `${currentPreset.hex}15`,
              borderColor: `${currentPreset.hex}40`,
              color: currentPreset.hex,
            }}
          >
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span>Profile Photo & Avatar Engine</span>
              <span
                className="px-2 py-0.5 rounded-full text-[10px] font-mono border"
                style={{
                  backgroundColor: `${currentPreset.hex}15`,
                  borderColor: `${currentPreset.hex}30`,
                  color: currentPreset.hex,
                }}
              >
                File Upload Enabled
              </span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
              Upload local image files (PNG, JPG, WEBP), link web URLs, or choose preset avatars.
            </p>
          </div>
        </div>

        {/* Reset / Clear Button */}
        <button
          type="button"
          onClick={handleResetDefault}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-200/60 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 transition-all"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Default</span>
        </button>
      </div>

      {/* Main Avatar & Actions Row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Left Column: Visual Avatar Preview */}
        <div className="md:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-white dark:bg-[#0b0f24] border border-slate-200/80 dark:border-slate-800 text-center">
          <div className="relative group mb-3">
            {/* Outer Glow Ring */}
            <div
              className={`absolute -inset-1.5 rounded-full bg-gradient-to-r ${currentPreset.gradientBg} opacity-70 blur-md group-hover:opacity-100 group-hover:blur-lg transition-all duration-300 animate-pulse`}
            />
            {/* Circular Avatar Container */}
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full p-1 bg-slate-950">
              <img
                src={currentPhotoUrl}
                alt={userName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full filter saturate-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';
                }}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Click to change photo from file"
                className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs rounded-full opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white text-[11px] font-semibold transition-all cursor-pointer"
              >
                <Upload className="w-5 h-5 mb-1 text-cyan-300" />
                <span>Change Photo</span>
              </button>
            </div>
          </div>

          <span className="text-xs font-bold text-slate-800 dark:text-slate-200 font-mono">
            {userName}
          </span>
          <span className="text-[11px] text-slate-500 font-mono mt-0.5">
            Active Display Photo
          </span>

          {lastUploadedMeta && (
            <div className="mt-3 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>
                {lastUploadedMeta.fileName} ({lastUploadedMeta.fileSizeKb} KB, {lastUploadedMeta.width}×
                {lastUploadedMeta.height})
              </span>
            </div>
          )}
        </div>

        {/* Right Column: Upload Modes & Controls */}
        <div className="md:col-span-8 space-y-4">
          {/* Mode Selector Tabs */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-300 dark:border-slate-800">
            <button
              type="button"
              id="upload-file-tab-btn"
              onClick={() => setMode('file')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
                mode === 'file'
                  ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-sm border border-slate-200 dark:border-slate-700'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Upload className="w-3.5 h-3.5" style={{ color: mode === 'file' ? currentPreset.hex : undefined }} />
              <span>Upload Local File (`type=file`)</span>
            </button>

            <button
              type="button"
              id="upload-url-tab-btn"
              onClick={() => setMode('url')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
                mode === 'url'
                  ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-sm border border-slate-200 dark:border-slate-700'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Link className="w-3.5 h-3.5" style={{ color: mode === 'url' ? currentPreset.hex : undefined }} />
              <span>Direct URL</span>
            </button>

            <button
              type="button"
              id="upload-presets-tab-btn"
              onClick={() => setMode('presets')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
                mode === 'presets'
                  ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-sm border border-slate-200 dark:border-slate-700'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" style={{ color: mode === 'presets' ? currentPreset.hex : undefined }} />
              <span>Curated Avatars</span>
            </button>
          </div>

          {/* MODE 1: FILE UPLOAD (type="file") */}
          {mode === 'file' && (
            <div className="space-y-3">
              {/* Hidden File Input */}
              <input
                ref={fileInputRef}
                id="profile-photo-file-input"
                type="file"
                accept="image/png, image/jpeg, image/jpg, image/webp, image/gif, image/svg+xml"
                onChange={handleFileInputChange}
                className="hidden"
              />

              {/* Drag and Drop Zone */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`relative flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-200 ${
                  isDragging
                    ? 'border-cyan-400 bg-cyan-500/10 scale-[1.01]'
                    : 'border-slate-300 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700 bg-white/70 dark:bg-[#0b0f24]/80'
                }`}
                style={isDragging ? { borderColor: currentPreset.hex } : undefined}
              >
                <div
                  className="p-3 rounded-2xl mb-2.5 border"
                  style={{
                    backgroundColor: `${currentPreset.hex}15`,
                    borderColor: `${currentPreset.hex}30`,
                    color: currentPreset.hex,
                  }}
                >
                  <Upload className={`w-6 h-6 ${isProcessing ? 'animate-bounce' : ''}`} />
                </div>
                <div className="text-center space-y-1">
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    <span className="font-bold underline" style={{ color: currentPreset.hex }}>
                      Click to browse image files
                    </span>{' '}
                    or drag & drop here
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                    Supports PNG, JPG, JPEG, WEBP, GIF, SVG (Auto-scaled & optimized)
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono px-1">
                <span>Direct client-side processing</span>
                <span>Max suggested: 10MB</span>
              </div>
            </div>
          )}

          {/* MODE 2: DIRECT URL */}
          {mode === 'url' && (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-mono font-semibold uppercase text-slate-500 mb-1">
                  Image Web URL (HTTPS)
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    id="profile-photo-url-input"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="https://images.unsplash.com/... or https://github.com/username.png"
                    className="flex-1 px-3.5 py-2.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white font-mono focus:outline-none focus:border-cyan-500"
                  />
                  <button
                    type="button"
                    onClick={handleApplyUrl}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-950 shadow-md transition-all shrink-0"
                    style={{ backgroundColor: currentPreset.hex }}
                  >
                    Apply URL
                  </button>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                Tip: You can use your GitHub avatar by entering{' '}
                <code className="text-slate-700 dark:text-slate-300">https://github.com/your-username.png</code>
              </p>
            </div>
          )}

          {/* MODE 3: PRESET AVATARS */}
          {mode === 'presets' && (
            <div className="space-y-2.5">
              <div className="text-xs font-mono text-slate-500 uppercase font-semibold mb-1">
                Click any portrait to instantly apply
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                {SAMPLE_AVATARS.map((item) => {
                  const isSelected = currentPhotoUrl === item.url;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectPreset(item.url, item.name)}
                      className={`relative group rounded-xl overflow-hidden aspect-square border-2 transition-all p-0.5 ${
                        isSelected
                          ? 'border-cyan-400 scale-105 shadow-md'
                          : 'border-slate-300 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600'
                      }`}
                      style={isSelected ? { borderColor: currentPreset.hex } : undefined}
                      title={item.name}
                    >
                      <img
                        src={item.url}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover rounded-lg"
                      />
                      {isSelected && (
                        <div
                          className="absolute bottom-1 right-1 p-0.5 rounded-full text-slate-950 shadow-sm"
                          style={{ backgroundColor: currentPreset.hex }}
                        >
                          <CheckCircle2 className="w-3 h-3 text-slate-950" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

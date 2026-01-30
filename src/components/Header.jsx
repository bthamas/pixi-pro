import React from 'react';
import { Zap, PanelLeftOpen, PanelRightOpen, Layers, Loader2, Undo2, Redo2, Layout, Moon, SunMedium, ImagePlus } from 'lucide-react';

/**
 * Fejléc komponens a navigációval és főbb vezérlőkkel.
 */
const Header = ({
    activeFile,
    files,
    showLeftSidebar,
    setShowLeftSidebar,
    showRightSidebar,
    setShowRightSidebar,
    updatePreviewSize,
    isProcessingBatch,
    handleBulkWebP,
    historyIndex,
    historyLength,
    undo,
    redo,
    compareMode,
    setCompareMode,
    isLightMode,
    setIsLightMode,
    fileInputRef,
    handleFileUpload
}) => {
    return (
        <header className="absolute top-0 left-0 right-0 h-16 z-50 flex items-center justify-between px-6 pointer-events-none">
            <div className="pointer-events-auto flex items-center gap-4 glass-panel px-4 py-2 rounded-full shadow-xl mt-4">
                <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 accent-gradient rounded-xl flex items-center justify-center shadow-lg shadow-pink-500/20">
                        <Zap className="w-4 h-4 text-white" fill="currentColor" />
                    </div>
                    <span className="font-bold tracking-tight text-sm hidden sm:block">PixiFlow <span className="opacity-50 font-normal">Pro</span></span>
                </div>

                <div className="w-px h-6 bg-current opacity-10 mx-1"></div>

                {activeFile && (
                    <div className="flex items-center gap-1">
                        <button
                            onClick={() => { setShowLeftSidebar(!showLeftSidebar); updatePreviewSize(); }}
                            className={`p-2 rounded-lg transition-all ${showLeftSidebar ? 'bg-zinc-500/10 text-pink-500' : 'text-slate-400 hover:text-current'}`}
                        >
                            <PanelLeftOpen size={18} />
                        </button>
                        <button
                            onClick={() => { setShowRightSidebar(!showRightSidebar); updatePreviewSize(); }}
                            className={`p-2 rounded-lg transition-all ${showRightSidebar ? 'bg-zinc-500/10 text-pink-500' : 'text-slate-400 hover:text-current'}`}
                        >
                            <PanelRightOpen size={18} />
                        </button>
                    </div>
                )}
            </div>

            <div className="pointer-events-auto flex items-center gap-3 glass-panel px-4 py-2 rounded-full shadow-xl mt-4">
                {files.length > 1 && (
                    <button
                        onClick={handleBulkWebP}
                        disabled={isProcessingBatch}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-lg shadow-indigo-500/20 mr-2"
                    >
                        {isProcessingBatch ? <Loader2 size={14} className="animate-spin" /> : <Layers size={14} />}
                        <span className="hidden md:inline">Bulk WebP</span>
                    </button>
                )}

                <div className="flex items-center gap-1 bg-zinc-500/10 p-1 rounded-lg">
                    <button
                        onClick={undo}
                        disabled={historyIndex <= 0}
                        className="p-1.5 rounded text-slate-400 disabled:opacity-30 hover:text-current transition-colors"
                    >
                        <Undo2 size={16} />
                    </button>
                    <button
                        onClick={redo}
                        disabled={historyIndex >= historyLength - 1}
                        className="p-1.5 rounded text-slate-400 disabled:opacity-30 hover:text-current transition-colors"
                    >
                        <Redo2 size={16} />
                    </button>
                </div>

                <button
                    onClick={() => setCompareMode(compareMode === 'split' ? 'side' : 'split')}
                    className={`p-2 rounded-lg transition-all ${compareMode === 'side' ? 'bg-pink-500/10 text-pink-500' : 'text-slate-400 hover:text-current'}`}
                >
                    <Layout size={18} />
                </button>

                <button
                    onClick={() => setIsLightMode(!isLightMode)}
                    className="p-2 rounded-lg text-slate-400 hover:text-current transition-colors"
                >
                    {isLightMode ? <Moon size={18} /> : <SunMedium size={18} />}
                </button>

                <button
                    onClick={() => fileInputRef.current?.click()}
                    className="accent-gradient w-9 h-9 flex items-center justify-center rounded-lg text-white shadow-lg hover:shadow-pink-500/25 transition-all hover:scale-105 active:scale-95"
                >
                    <ImagePlus size={18} />
                </button>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    className="hidden"
                    multiple
                    accept="image/*"
                />
            </div>
        </header>
    );
};

export default Header;

import React from 'react';
import { FileImage, Download } from 'lucide-react';
import ControlSlider from './ui/ControlSlider';

/**
 * Jobb oldali oldalsáv: Exportálás beállításai és letöltés.
 */
const RightSidebar = ({
    isLightMode,
    settings,
    setSettings,
    pushToHistory,
    sizeStats,
    handleDownload,
    activeFileName,
    processedUrl
}) => {

    // Segédfüggvény a méret formázásához
    const formatSize = (bytes) => {
        if (!bytes || bytes === 0) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    const difference = sizeStats.original > 0
        ? Math.round(((sizeStats.processed - sizeStats.original) / sizeStats.original) * 100)
        : 0;

    // Szín és előjel meghatározása
    const diffColor = difference > 0 ? 'text-red-500 bg-red-500/10' : 'text-emerald-500 bg-emerald-500/10';
    const diffSign = difference > 0 ? '+' : '';

    return (
        <aside className="w-80 glass-panel rounded-3xl flex flex-col shrink-0 z-30 overflow-y-auto no-scrollbar animate-in slide-in-from-right-10 fade-in duration-500 shadow-2xl">
            <div className="p-5 space-y-8">
                <section>
                    <h3 className="text-[11px] font-bold uppercase tracking-widest opacity-60 mb-5 flex items-center gap-2">
                        <FileImage size={14} /> Exportálás
                    </h3>

                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-2">
                            {['image/jpeg', 'image/png', 'image/webp', 'image/avif'].map(fmt => (
                                <button
                                    key={fmt}
                                    onClick={() => { const s = { ...settings, format: fmt }; setSettings(s); pushToHistory(s); }}
                                    className={`py-3 rounded-xl text-[10px] font-bold uppercase border transition-all ${settings.format === fmt ? 'accent-gradient text-white border-transparent shadow-lg shadow-pink-500/20' : `${isLightMode ? 'bg-zinc-100 border-transparent hover:bg-zinc-200' : 'bg-white/5 border-transparent hover:bg-white/10'}`}`}
                                >
                                    {fmt.split('/')[1]}
                                </button>
                            ))}
                        </div>

                        {settings.format !== 'image/png' && (
                            <div className={`p-4 rounded-xl ${isLightMode ? 'bg-zinc-100' : 'bg-black/20'}`}>
                                <ControlSlider
                                    label="Minőség"
                                    value={Math.round(settings.quality * 100)}
                                    min={5}
                                    max={100}
                                    unit="%"
                                    onChange={v => setSettings({ ...settings, quality: v / 100 })}
                                    onCommit={() => pushToHistory(settings)}
                                    isLight={isLightMode}
                                />
                            </div>
                        )}
                    </div>

                    <div className="mt-8 relative group cursor-default">
                        <div className="absolute inset-0 bg-pink-500/20 blur-xl rounded-full group-hover:bg-pink-500/30 transition-all"></div>
                        <div className={`relative p-5 rounded-2xl border ${isLightMode ? 'bg-white border-zinc-200' : 'bg-zinc-900 border-white/10'} flex flex-col items-center gap-1`}>
                            <span className="text-[10px] font-black uppercase tracking-widest opacity-50">Becsült méret</span>
                            <div className="text-4xl font-black tracking-tighter tabular-nums my-1">{formatSize(sizeStats.processed)}</div>
                            <div className="flex items-center gap-3 mt-2">
                                <span className="text-xs line-through opacity-40">{formatSize(sizeStats.original)}</span>
                                <span className={`text-sm font-black px-2 py-1 rounded-md ${diffColor}`}>
                                    {diffSign}{difference}%
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="pt-2">
                    <button
                        onClick={() => handleDownload(processedUrl, activeFileName)}
                        className="w-full accent-gradient text-white py-4 rounded-xl text-xs font-bold uppercase tracking-widest shadow-xl shadow-pink-500/30 hover:shadow-pink-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                    >
                        <Download size={18} /> Mentés
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default RightSidebar;

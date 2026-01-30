import React, { useState } from 'react';
import { Wand2, ChevronUp, ChevronDown, Loader2, Sparkles, Trash2, Maximize, Lock, Unlock, ImageIcon, Sliders } from 'lucide-react';
import InputGroup from './ui/InputGroup';
import ControlSlider from './ui/ControlSlider';

/**
 * Bal oldali oldalsáv: AI eszközök, méretezés, szűrők, finomhangolás.
 */
const LeftSidebar = ({
    isLightMode,
    aiPrompt,
    setAiPrompt,
    handleAiEdit,
    isAiLoading,
    aiError,
    settings,
    setSettings,
    pushToHistory,
    updateDimension,
    lockAspectRatio,
    setLockAspectRatio,
    recipes,
    isAiExpanded,
    setIsAiExpanded,
    isAdjustmentsExpanded,
    setIsAdjustmentsExpanded,
    isMorePresetsExpanded,
    setIsMorePresetsExpanded
}) => {

    const handleResizePreset = (e) => {
        const resizePresets = [
            { name: "Full HD (1080p)", w: 1920, h: 1080 },
            { name: "HD Ready (720p)", w: 1280, h: 720 },
            { name: "4K Ultra HD", w: 3840, h: 2160 },
            { name: "Instagram Square", w: 1080, h: 1080 },
            { name: "Instagram Story", w: 1080, h: 1920 }
        ];
        const preset = resizePresets.find(p => p.name === e.target.value);
        if (preset) updateDimension('width', preset.w);
    };

    return (
        <aside className="w-80 glass-panel rounded-3xl flex flex-col shrink-0 z-30 overflow-y-auto no-scrollbar animate-in slide-in-from-left-10 fade-in duration-500 shadow-2xl">
            <div className="p-5 space-y-6">
                {/* AI Section - Highlighted */}
                <div className={`rounded-2xl p-1 bg-gradient-to-r from-pink-500/20 to-violet-500/20`}>
                    <section className={`${isLightMode ? 'bg-white/80' : 'bg-zinc-900/80'} rounded-xl p-4 transition-all`}>
                        <div
                            className="flex items-center justify-between mb-3 cursor-pointer"
                            onClick={() => setIsAiExpanded(!isAiExpanded)}
                        >
                            <h3 className="text-[11px] font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500 flex items-center gap-2">
                                <Wand2 size={14} /> AI Mágus
                            </h3>
                            {isAiExpanded ? <ChevronUp size={14} className="text-pink-500" /> : <ChevronDown size={14} className="text-pink-500" />}
                        </div>
                        {isAiExpanded && (
                            <div className="space-y-3 animate-in slide-in-from-top-2">
                                <textarea
                                    value={aiPrompt}
                                    onChange={(e) => setAiPrompt(e.target.value)}
                                    onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleAiEdit(); } }}
                                    placeholder="Pl: Tegyél rá napszemüveget..."
                                    className={`w-full ${isLightMode ? 'bg-zinc-100' : 'bg-black/30'} rounded-lg px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-pink-500/50 min-h-[70px] no-scrollbar resize-none`}
                                />
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleAiEdit()}
                                        disabled={isAiLoading || !aiPrompt}
                                        className="flex-1 accent-gradient text-white py-2 rounded-lg text-[10px] font-bold uppercase transition-all shadow-lg shadow-pink-500/20 hover:shadow-pink-500/40 disabled:opacity-50 disabled:shadow-none"
                                    >
                                        {isAiLoading ? <Loader2 size={12} className="animate-spin inline mr-1" /> : <Sparkles size={12} className="inline mr-1" />} Generálás
                                    </button>
                                    <button
                                        onClick={() => handleAiEdit("Remove background")}
                                        disabled={isAiLoading}
                                        className={`px-3 py-2 rounded-lg text-[10px] font-bold uppercase transition-colors ${isLightMode ? 'bg-zinc-200 hover:bg-zinc-300' : 'bg-white/5 hover:bg-white/10'}`}
                                        title="Háttér eltávolítása"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                                {aiError && <p className="text-[10px] text-red-400 bg-red-500/10 p-2 rounded border border-red-500/20">{aiError}</p>}
                            </div>
                        )}
                    </section>
                </div>

                {/* Standard Tools */}
                <div className="space-y-6">
                    <section>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-[11px] font-bold uppercase tracking-widest opacity-60 flex items-center gap-2"><Maximize size={14} /> Méretezés</h3>
                            <button onClick={() => setLockAspectRatio(!lockAspectRatio)} className={`p-1.5 rounded-md transition-colors ${lockAspectRatio ? 'text-pink-500 bg-pink-500/10' : 'opacity-40 hover:opacity-100'}`}>{lockAspectRatio ? <Lock size={12} /> : <Unlock size={12} />}</button>
                        </div>
                        <select
                            onChange={(e) => { const val = e.target.value; if (val.includes('%')) { updateDimension('width', Math.round(settings.originalWidth * (parseInt(val) / 100))); } else handleResizePreset(e); }}
                            className={`w-full ${isLightMode ? 'bg-zinc-100' : 'bg-white/5'} rounded-xl px-4 py-2.5 text-xs font-bold mb-3 outline-none cursor-pointer hover:bg-zinc-500/10 transition-colors appearance-none`}
                        >
                            <option value="" disabled hidden>Válassz méretet...</option>
                            <option value="100%">100% (Eredeti)</option>
                            <option value="50%">50% (Fél méret)</option>
                            <option value="25%">25% (Kicsi)</option>
                            <option value="Full HD (1080p)">Full HD (1080p)</option>
                            <option value="Instagram Square">Instagram Square</option>
                        </select>
                        <div className="grid grid-cols-2 gap-2">
                            <InputGroup label="Szél" value={settings.width} onChange={e => updateDimension('width', e.target.value)} isLight={isLightMode} />
                            <InputGroup label="Mag" value={settings.height} onChange={e => updateDimension('height', e.target.value)} isLight={isLightMode} />
                        </div>
                    </section>

                    <section>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-[11px] font-bold uppercase tracking-widest opacity-60 flex items-center gap-2"><ImageIcon size={14} /> Filterek</h3>
                            <button onClick={() => setIsMorePresetsExpanded(!isMorePresetsExpanded)} className="text-[10px] font-bold text-pink-500">{isMorePresetsExpanded ? 'Kevesebb' : 'Több'}</button>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            {recipes.slice(0, isMorePresetsExpanded ? 8 : 4).map(p => (
                                <button
                                    key={p.name}
                                    onClick={() => { setSettings(s => ({ ...s, ...p.set })); pushToHistory({ ...settings, ...p.set }); }}
                                    className={`py-2 rounded-lg text-[10px] font-bold transition-all ${isLightMode ? 'bg-zinc-100 hover:bg-zinc-200' : 'bg-white/5 hover:bg-white/10 hover:border-pink-500/30 border border-transparent'}`}
                                >
                                    {p.name}
                                </button>
                            ))}
                        </div>
                    </section>

                    <section>
                        <div className="flex items-center justify-between mb-4 cursor-pointer" onClick={() => setIsAdjustmentsExpanded(!isAdjustmentsExpanded)}>
                            <h3 className="text-[11px] font-bold uppercase tracking-widest opacity-60 flex items-center gap-2"><Sliders size={14} /> Finomhangolás</h3>
                            {isAdjustmentsExpanded ? <ChevronUp size={14} className="opacity-50" /> : <ChevronDown size={14} className="opacity-50" />}
                        </div>
                        {isAdjustmentsExpanded && (
                            <div className="space-y-5 animate-in slide-in-from-top-2">
                                <ControlSlider label="Fényerő" value={settings.brightness} min={0} max={200} onChange={v => setSettings({ ...settings, brightness: v })} onCommit={() => pushToHistory(settings)} isLight={isLightMode} />
                                <ControlSlider label="Kontraszt" value={settings.contrast} min={0} max={200} onChange={v => setSettings({ ...settings, contrast: v })} onCommit={() => pushToHistory(settings)} isLight={isLightMode} />
                                <ControlSlider label="Telítettség" value={settings.saturation} min={0} max={200} onChange={v => setSettings({ ...settings, saturation: v })} onCommit={() => pushToHistory(settings)} isLight={isLightMode} />
                                <ControlSlider label="Elmosás" value={settings.blur} min={0} max={10} onChange={v => setSettings({ ...settings, blur: v })} onCommit={() => pushToHistory(settings)} isLight={isLightMode} />
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </aside>
    );
};

export default LeftSidebar;

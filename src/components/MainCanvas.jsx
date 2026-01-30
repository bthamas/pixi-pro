import React from 'react';
import { ArrowRightLeft, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

/**
 * Fő vászon a kép megjelenítéséhez.
 */
const MainCanvas = ({
    isLightMode,
    isPanning,
    handleWheel,
    handlePanStart,
    imageFrameRef,
    panOffset,
    zoom,
    compareMode,
    processedImgRef,
    processedUrl,
    updatePreviewSize,
    comparePosition,
    previewSize,
    activeFile,
    setIsDraggingSlider,
    setZoom,
    setPanOffset
}) => {
    const mainCanvasRef = React.useRef(null);

    // Passzív eseménykezelő javítása a görgetés blokkolásához
    React.useEffect(() => {
        const container = mainCanvasRef.current;
        if (!container) return;

        const onWheel = (e) => {
            e.preventDefault();
            handleWheel(e);
        };

        container.addEventListener('wheel', onWheel, { passive: false });
        return () => container.removeEventListener('wheel', onWheel);
    }, [handleWheel]);

    return (
        <div
            ref={mainCanvasRef}
            className={`flex-1 relative rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center transition-all duration-500 ${isPanning ? 'cursor-grabbing' : 'cursor-grab'}`}
            style={{ background: isLightMode ? '#e4e4e7' : '#000000' }}
            onMouseDown={handlePanStart}
        >
            {/* Checkerboard Pattern */}
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `linear-gradient(45deg, #808080 25%, transparent 25%), linear-gradient(-45deg, #808080 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #808080 75%), linear-gradient(-45deg, transparent 75%, #808080 75%)`, backgroundSize: '20px 20px', backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px' }}></div>

            <div
                ref={imageFrameRef}
                className={`relative flex items-center justify-center transition-transform duration-100 ease-out select-none ${compareMode === 'split' ? 'shadow-2xl' : ''}`}
                style={{ transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoom})` }}
            >
                {compareMode === 'split' ? (
                    <div className="relative group">
                        {processedUrl ? (
                            <img
                                ref={processedImgRef}
                                src={processedUrl}
                                onLoad={updatePreviewSize}
                                className="max-w-none max-h-[75vh] block pointer-events-none shadow-2xl"
                                alt="Output"
                            />
                        ) : (
                            <div className="flex items-center justify-center h-[75vh] w-full text-white/50">
                                <span className="text-sm">Várakozás a feldolgozásra...</span>
                            </div>
                        )}

                        <div className="absolute left-0 top-0 h-full overflow-hidden z-10 border-r border-white/50 shadow-[5px_0_20px_rgba(0,0,0,0.3)]" style={{ width: `${comparePosition}%`, height: previewSize.height }}>
                            <img
                                src={activeFile.originalUrl}
                                className="max-w-none max-h-[75vh] block pointer-events-none"
                                style={{ width: previewSize.width, height: previewSize.height }}
                                alt="Bemenet"
                            />
                        </div>

                        {/* Handle */}
                        <div
                            className="absolute top-0 bottom-0 z-20 flex items-center justify-center cursor-ew-resize"
                            style={{ left: `${comparePosition}%`, width: `${1 / zoom}px` }}
                            onMouseDown={e => { e.preventDefault(); e.stopPropagation(); setIsDraggingSlider(true); }}
                        >
                            <div className="w-8 h-8 rounded-full bg-white shadow-[0_0_15px_rgba(0,0,0,0.3)] flex items-center justify-center transform hover:scale-110 active:scale-95 transition-transform" style={{ transform: `scale(${Math.max(0.5, 1 / zoom)})` }}>
                                <ArrowRightLeft size={14} className="text-slate-900" />
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex gap-12 items-center">
                        <div className="flex flex-col gap-2 items-center">
                            <span className="text-[10px] font-bold uppercase bg-black/50 text-white px-2 py-1 rounded backdrop-blur">Eredeti</span>
                            <img src={activeFile.originalUrl} className="max-h-[65vh] shadow-2xl border border-white/10" alt="Orig" />
                        </div>
                        <div className="flex flex-col gap-2 items-center">
                            <span className="text-[10px] font-bold uppercase accent-gradient text-white px-2 py-1 rounded shadow-lg">Eredmény</span>
                            {processedUrl ? (
                                <img src={processedUrl} className="max-h-[65vh] shadow-2xl border border-pink-500/30" alt="Proc" />
                            ) : (
                                <div className="w-64 h-48 bg-white/5 border border-pink-500/30 flex items-center justify-center rounded text-zinc-500 text-xs">
                                    Feldolgozás...
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* Floating Canvas Controls */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 glass-panel px-4 py-2 rounded-full flex items-center gap-4 shadow-2xl scale-100 hover:scale-105 transition-transform z-30">
                <button onClick={() => setZoom(Math.max(0.1, zoom * 0.8))} className="hover:text-pink-500 transition-colors"><ZoomOut size={16} /></button>
                <span className="text-[10px] font-mono font-bold w-12 text-center">{Math.round(zoom * 100)}%</span>
                <button onClick={() => setZoom(Math.min(10, zoom * 1.2))} className="hover:text-pink-500 transition-colors"><ZoomIn size={16} /></button>
                <div className="w-px h-4 bg-current opacity-20"></div>
                <button onClick={() => { setZoom(1); setPanOffset({ x: 0, y: 0 }); }} className="hover:text-pink-500 transition-colors" title="Fit to screen"><RotateCcw size={14} /></button>
            </div>
        </div>
    );
};

export default MainCanvas;

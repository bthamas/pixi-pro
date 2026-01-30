import React from 'react';
import { Layers, X } from 'lucide-react';

/**
 * Alsó filmszalag a képek közötti váltáshoz.
 */
const Filmstrip = ({
    files,
    activeFileIndex,
    setActiveFileIndex,
    removeFile
}) => {
    if (files.length <= 1) return null;

    return (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50">
            <div className="glass-panel px-4 py-3 rounded-2xl flex items-center gap-3 shadow-2xl max-w-[90vw] overflow-x-auto no-scrollbar">
                <div className="flex flex-col items-center justify-center px-2 border-r border-white/10 mr-1 opacity-50">
                    <Layers size={14} />
                    <span className="text-[8px] font-bold uppercase mt-1">Galéria</span>
                </div>
                {files.map((f, i) => (
                    <div
                        key={f.id}
                        onClick={() => setActiveFileIndex(i)}
                        className={`relative w-16 h-12 rounded-lg cursor-pointer overflow-hidden transition-all flex-shrink-0 ${activeFileIndex === i ? 'ring-2 ring-pink-500 scale-105' : 'opacity-60 hover:opacity-100 hover:scale-105'}`}
                    >
                        <img src={f.originalUrl} className="w-full h-full object-cover" alt="" />
                        <button
                            onClick={(e) => removeFile(f.id, e)}
                            className="absolute top-0.5 right-0.5 bg-black/60 p-0.5 rounded hover:bg-red-500 transition-colors z-10"
                        >
                            <X size={10} className="text-white" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Filmstrip;

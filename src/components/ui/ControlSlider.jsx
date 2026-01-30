import React from 'react';

/**
 * Csúszka vezérlő elem érték visszajelzéssel.
 * @param {Object} props
 * @param {string} props.label - A csúszka címkéje
 * @param {number} props.value - Jelenlegi érték
 * @param {number} props.min - Minimum érték
 * @param {number} props.max - Maximum érték
 * @param {string} [props.unit=""] - Mértékegység (pl. %)
 * @param {function} props.onChange - Változás kezelő
 * @param {boolean} props.isLight - Világos mód
 */
const ControlSlider = ({ label, value, min, max, unit = "", onChange, onCommit, isLight }) => (
    <div className="space-y-2">
        <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider">
            <span className="opacity-60">{label}</span>
            <span className="text-pink-500">{value}{unit}</span>
        </div>
        <input
            type="range"
            min={min}
            max={max}
            value={value}
            onChange={e => onChange(parseInt(e.target.value))}
            onMouseUp={() => onCommit && onCommit()}
            onTouchEnd={() => onCommit && onCommit()}
            className="w-full h-1.5 bg-zinc-500/20 rounded-full appearance-none cursor-pointer accent-pink-500 hover:accent-pink-400 transition-all"
        />
    </div>
);

export default ControlSlider;

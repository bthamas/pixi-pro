import React from 'react';


/**
 * Bemeneti mező csoport címkével és numerikus beviteli lehetőséggel.
 * @param {Object} props
 * @param {string} props.label - A mező címkéje
 * @param {number} props.value - A jelenlegi érték
 * @param {function} props.onChange - Változás kezelő függvény
 * @param {boolean} props.isLight - Világos mód állapot
 */
const InputGroup = ({ label, value, onChange, isLight }) => (
    <div className={`flex items-center justify-between p-2 rounded-lg ${isLight ? 'bg-zinc-100' : 'bg-black/30'}`}>
        <span className="text-[9px] font-bold uppercase opacity-50 ml-1">{label}</span>
        <input
            type="number"
            value={value}
            onChange={onChange}
            className="w-16 bg-transparent text-right text-xs font-mono font-bold outline-none"
        />
    </div>
);

export default InputGroup;

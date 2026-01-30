"use client";

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Upload } from 'lucide-react';
import Header from '../components/Header';
import LeftSidebar from '../components/LeftSidebar';
import RightSidebar from '../components/RightSidebar';
import MainCanvas from '../components/MainCanvas';
import Filmstrip from '../components/Filmstrip';

const App = () => {
    // --- Állapotkezelés és alapvető logika definíciók ---
    const [files, setFiles] = useState([]);
    const [activeFileIndex, setActiveFileIndex] = useState(0);
    const [image, setImage] = useState(null);
    const [processedUrl, setProcessedUrl] = useState(null);
    const [comparePosition, setComparePosition] = useState(50);
    const [isDraggingSlider, setIsDraggingSlider] = useState(false);
    const [isProcessingBatch, setIsProcessingBatch] = useState(false);
    const [lockAspectRatio, setLockAspectRatio] = useState(true);
    const [previewSize, setPreviewSize] = useState({ width: 0, height: 0 });
    const [history, setHistory] = useState([]);
    const [historyIndex, setHistoryIndex] = useState(-1);
    const [isLightMode, setIsLightMode] = useState(false);
    const [compareMode, setCompareMode] = useState('split');
    const [sizeStats, setSizeStats] = useState({ original: 0, processed: 0 });

    // Felhasználói felület állapotai
    const [showLeftSidebar, setShowLeftSidebar] = useState(true);
    const [showRightSidebar, setShowRightSidebar] = useState(true);
    const [zoom, setZoom] = useState(1);
    const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
    const [isPanning, setIsPanning] = useState(false);
    const [startPanPos, setStartPanPos] = useState({ x: 0, y: 0 });

    // AI funkcióhoz kapcsolódó állapotok
    const [aiPrompt, setAiPrompt] = useState("");
    const [isAiLoading, setIsAiLoading] = useState(false);
    const [aiError, setAiError] = useState(null);

    // Oldalsáv szekciók lenyitása/becsukása
    const [isAdjustmentsExpanded, setIsAdjustmentsExpanded] = useState(false);
    const [isMorePresetsExpanded, setIsMorePresetsExpanded] = useState(false);
    const [isAiExpanded, setIsAiExpanded] = useState(true);

    const [settings, setSettings] = useState({
        brightness: 100,
        contrast: 100,
        saturation: 100,
        grayscale: 0,
        sepia: 0,
        blur: 0,
        hue: 0,
        width: 0,
        height: 0,
        originalWidth: 0,
        originalHeight: 0,
        quality: 0.8,
        format: 'image/jpeg'
    });

    const imageFrameRef = useRef(null);
    const processedImgRef = useRef(null);
    const fileInputRef = useRef(null);
    const activeFile = files[activeFileIndex] || null;

    const recipes = [
        { name: 'Alap', set: { brightness: 100, contrast: 100, saturation: 100, grayscale: 0, sepia: 0, blur: 0, hue: 0 } },
        { name: 'Élénk', set: { brightness: 110, contrast: 120, saturation: 150, grayscale: 0, sepia: 0, blur: 0, hue: 0 } },
        { name: 'Cinematic', set: { brightness: 100, contrast: 125, saturation: 85, grayscale: 0, sepia: 10, blur: 0, hue: 10 } },
        { name: 'B&W Classic', set: { brightness: 105, contrast: 115, saturation: 0, grayscale: 100, sepia: 0, blur: 0, hue: 0 } },
        { name: 'Teal & Orange', set: { brightness: 100, contrast: 115, saturation: 120, grayscale: 0, sepia: 0, blur: 0, hue: 15 } },
        { name: 'Cyberpunk', set: { brightness: 110, contrast: 130, saturation: 160, grayscale: 0, sepia: 0, blur: 0, hue: 280 } },
        { name: 'Faded Retro', set: { brightness: 110, contrast: 85, saturation: 80, grayscale: 0, sepia: 30, blur: 0.5, hue: 0 } },
        { name: 'Dreamy Glow', set: { brightness: 115, contrast: 90, saturation: 110, grayscale: 0, sepia: 10, blur: 2, hue: 0 } }
    ];

    const pushToHistory = useCallback((currentSettings) => {
        setHistory(prev => {
            const newHistory = prev.slice(0, historyIndex + 1);
            newHistory.push(JSON.stringify(currentSettings));
            if (newHistory.length > 30) newHistory.shift();
            return newHistory;
        });
        setHistoryIndex(prev => Math.min(prev + 1, 29));
    }, [historyIndex]);

    const undo = () => {
        if (historyIndex > 0) {
            const prevSettings = JSON.parse(history[historyIndex - 1]);
            setSettings(prevSettings);
            setHistoryIndex(prev => prev - 1);
        }
    };

    const redo = () => {
        if (historyIndex < history.length - 1) {
            const nextSettings = JSON.parse(history[historyIndex + 1]);
            setSettings(nextSettings);
            setHistoryIndex(prev => prev + 1);
        }
    };

    const processFiles = (uploadedFiles) => {
        const validFiles = Array.from(uploadedFiles).filter(file => file.type.startsWith('image/'));
        if (validFiles.length > 0) {
            const newFiles = validFiles.map(file => ({
                id: Math.random().toString(36).substr(2, 9),
                file,
                name: file.name,
                originalUrl: URL.createObjectURL(file), // URL létrehozása a fájl előnézetéhez
                originalSize: file.size,
                status: 'pending'
            }));
            setFiles(prev => [...prev, ...newFiles]);
            if (files.length === 0) setActiveFileIndex(0);
        }
    };

    const handleFileUpload = (e) => {
        if (e.target.files) processFiles(e.target.files);
    };

    const removeFile = (id, e) => {
        e.stopPropagation();
        const indexToRemove = files.findIndex(f => f.id === id);
        setFiles(prev => prev.filter(f => f.id !== id));
        if (indexToRemove === activeFileIndex) setActiveFileIndex(0);
        else if (indexToRemove < activeFileIndex) setActiveFileIndex(prev => prev - 1);
    };

    useEffect(() => {
        const handlePaste = (e) => {
            const items = e.clipboardData.items;
            for (let i = 0; i < items.length; i++) {
                if (items[i].type.indexOf("image") !== -1) {
                    processFiles([items[i].getAsFile()]);
                }
            }
        };
        window.addEventListener('paste', handlePaste);
        return () => window.removeEventListener('paste', handlePaste);
    }, [files.length]);

    // Egy kiválasztott demo kép betöltése
    const handleDemoLoad = async (demoUrl, demoName, e) => {
        e.stopPropagation(); // Ne nyissa meg a fájlkezelőt

        try {
            const response = await fetch(demoUrl);
            const blob = await response.blob();
            const file = new File([blob], demoName, { type: 'image/jpeg' });

            const newFile = {
                id: Math.random().toString(36).substr(2, 9),
                file,
                name: demoName,
                originalUrl: URL.createObjectURL(file),
                originalSize: file.size,
                status: 'pending'
            };

            setFiles(prev => [...prev, newFile]);
            setActiveFileIndex(files.length); // Az új kép lesz az aktív (ami a lista végére kerül)
        } catch (error) {
            console.error("Hiba a demo kép betöltésekor:", error);
        }
    };

    const updatePreviewSize = useCallback(() => {
        setTimeout(() => {
            if (processedImgRef.current) {
                setPreviewSize({
                    width: processedImgRef.current.offsetWidth,
                    height: processedImgRef.current.offsetHeight
                });
            }
        }, 150);
    }, []);

    useEffect(() => {
        const handleGlobalMouseMove = (e) => {
            if (isDraggingSlider && imageFrameRef.current) {
                const rect = imageFrameRef.current.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                setComparePosition(Math.max(0, Math.min(100, x)));
            } else if (isPanning) {
                const dx = e.clientX - startPanPos.x;
                const dy = e.clientY - startPanPos.y;
                setPanOffset(prev => ({ x: prev.x + dx, y: prev.y + dy }));
                setStartPanPos({ x: e.clientX, y: e.clientY });
            }
        };
        const handleGlobalMouseUp = () => {
            setIsDraggingSlider(false);
            setIsPanning(false);
        };
        if (isDraggingSlider || isPanning) {
            window.addEventListener('mousemove', handleGlobalMouseMove);
            window.addEventListener('mouseup', handleGlobalMouseUp);
        }
        return () => {
            window.removeEventListener('mousemove', handleGlobalMouseMove);
            window.removeEventListener('mouseup', handleGlobalMouseUp);
        };
    }, [isDraggingSlider, isPanning, startPanPos]);

    const handleWheel = useCallback((e) => {
        if (!activeFile) return;
        e.preventDefault();
        const factor = e.deltaY > 0 ? 0.9 : 1.1;
        setZoom(prev => Math.max(0.1, Math.min(10, prev * factor)));
    }, [activeFile]);

    const handlePanStart = (e) => {
        if (e.button !== 0 || isDraggingSlider) return;
        setStartPanPos({ x: e.clientX, y: e.clientY });
        setIsPanning(true);
    };

    const loadActiveImage = useCallback(() => {
        if (!activeFile) { setImage(null); return; }
        const img = new Image();
        img.onload = () => {
            const initSettings = {
                ...settings,
                width: img.width,
                height: img.height,
                originalWidth: img.width,
                originalHeight: img.height
            };
            setSettings(initSettings);
            setImage(img);
            setZoom(1);
            setPanOffset({ x: 0, y: 0 });
            setHistory([JSON.stringify(initSettings)]);
            setHistoryIndex(0);
            setSizeStats(s => ({ ...s, original: activeFile.originalSize }));
        };
        img.src = activeFile.originalUrl;
    }, [activeFile]);

    useEffect(() => { loadActiveImage(); }, [loadActiveImage]);

    const applyFiltersToCanvas = (img, config) => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = config.width;
        canvas.height = config.height;
        ctx.filter = `brightness(${config.brightness}%) contrast(${config.contrast}%) saturate(${config.saturation}%) grayscale(${config.grayscale}%) sepia(${config.sepia}%) blur(${config.blur}px) hue-rotate(${config.hue}deg)`;
        ctx.drawImage(img, 0, 0, config.width, config.height);
        const dataUrl = canvas.toDataURL(config.format, config.quality);
        const base64Str = dataUrl.split(',')[1];
        const decodedLen = atob(base64Str).length;
        setSizeStats(prev => ({ ...prev, processed: decodedLen }));
        return dataUrl;
    };

    useEffect(() => {
        if (!image) return;
        // Képfeldolgozás hatékony frissítése (debounce)
        const timeoutId = setTimeout(() => {
            setProcessedUrl(applyFiltersToCanvas(image, settings));
        }, 16);
        return () => clearTimeout(timeoutId);
    }, [image, settings]);

    const updateDimension = (type, val) => {
        const v = parseInt(val) || 0;
        let newSettings;
        if (lockAspectRatio && image) {
            const r = image.width / image.height;
            if (type === 'width') newSettings = { ...settings, width: v, height: Math.round(v / r) };
            else newSettings = { ...settings, height: v, width: Math.round(v * r) };
        } else newSettings = { ...settings, [type]: v };
        setSettings(newSettings);
        pushToHistory(newSettings);
    };

    const handleDownload = (url, name) => {
        const ext = settings.format.split('/')[1];
        const link = document.createElement('a');
        link.download = `${name.split('.')[0]}_optimized.${ext}`;
        link.href = url || processedUrl;
        link.click();
    };

    const handleBulkWebP = async () => {
        setIsProcessingBatch(true);
        for (let i = 0; i < files.length; i++) {
            const f = files[i];
            const img = new Image();
            await new Promise(r => {
                img.onload = r;
                img.src = f.originalUrl;
            });
            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0);
            const url = canvas.toDataURL('image/webp', 0.9);
            const link = document.createElement('a');
            link.download = `${f.name.split('.')[0]}.webp`;
            link.href = url;
            link.click();
        }
        setIsProcessingBatch(false);
    };

    // --- AI alapú képszerkesztési funkció megvalósítása ---
    const handleAiEdit = async (customPrompt = null) => {
        const prompt = customPrompt || aiPrompt;
        if (!prompt || !image) return;

        setIsAiLoading(true);
        setAiError(null);

        const apiKey = "AIzaSyC5dK3yyamtshudBKUeTHlIEx7DcUOrrH0";
        const systemInstructionText = `
            You are an expert image processing AI assistant. 
            The user will provide an image and a request (e.g., "make it look cyberpunky" or "fix the lighting").
            Your job is to analyze the image and the request, and generate a JSON object containing adjustments for a photo editor.
            Output ONLY valid JSON, no markdown, no explanation.
            Available adjustments (all numbers): brightness (0-200), contrast (0-200), saturation (0-200), grayscale (0-100), sepia (0-100), blur (0-20), hue (0-360).
            Example Output: {"brightness": 110, "contrast": 120}
        `;
        const fullPromptText = `User request: ${prompt}. \n\n${systemInstructionText}`;

        try {
            // Kép előkészítése és konvertálása Base64 formátumba
            const canvas = document.createElement('canvas');
            canvas.width = image.width;
            canvas.height = image.height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(image, 0, 0);
            const base64Data = canvas.toDataURL('image/jpeg', 0.8).split(',')[1];

            // AI modellek kiválasztása
            console.log("Modell keresés indítása...");
            const preferredModels = ["models/gemini-1.5-flash", "models/gemini-1.5-pro", "models/gemini-1.5-flash-001"];
            let selectedModel = preferredModels[0];

            try {
                // Időkorlát a modellek listázásához
                const listController = new AbortController();
                const listTimeoutId = setTimeout(() => listController.abort(), 5000);

                const listResp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`, {
                    signal: listController.signal
                });
                clearTimeout(listTimeoutId);

                if (listResp.ok) {
                    const listData = await listResp.json();
                    const availableNames = listData.models?.map(m => m.name) || [];
                    console.log("Elérhető modellek:", availableNames);

                    // Megfelelő modell keresése a listában
                    const foundPreferred = preferredModels.find(pref => availableNames.includes(pref));

                    if (foundPreferred) {
                        selectedModel = foundPreferred;
                        console.log(`Kiválasztott modell: ${selectedModel}`);
                    } else {
                        // Alternatív modell keresése, ha az elsődlegesek nem elérhetők
                        const validModel = listData.models?.find(m =>
                            m.name.includes("gemini") &&
                            m.supportedGenerationMethods?.includes("generateContent") &&
                            (m.name.includes("flash") || m.name.includes("pro"))
                        );
                        if (validModel) {
                            selectedModel = validModel.name;
                            console.log(`Alternatíva: ${selectedModel}`);
                        }
                    }
                }
            } catch (e) {
                console.warn("Hiba a modellek lekérésekor, alapértelmezett használata:", e);
            }

            // API kérés összeállítása
            const modelNameClean = selectedModel.startsWith('models/') ? selectedModel.replace('models/', '') : selectedModel;
            const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelNameClean}:generateContent?key=${apiKey}`;

            console.log(`Generálás indítása: ${modelNameClean}`);

            const payload = {
                contents: [{
                    parts: [
                        { text: fullPromptText },
                        { inlineData: { mimeType: "image/jpeg", data: base64Data } }
                    ]
                }]
            };

            // Időkorlát beállítása a generáláshoz
            const genController = new AbortController();
            const genTimeoutId = setTimeout(() => genController.abort(), 30000);

            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
                signal: genController.signal
            });
            clearTimeout(genTimeoutId);

            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                throw new Error(`API válasz hiba: ${response.status} - ${JSON.stringify(errData)}`);
            }

            const data = await response.json();
            console.log("AI válasz megérkezett");

            const textResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;

            if (!textResponse) throw new Error("Üres válasz az AI-tól.");

            processAiResponse(textResponse);
        } catch (err) {
            console.error("AI hiba:", err);
            // Felhasználói visszajelzés hiba esetén
            if (err.name === 'AbortError') {
                setAiError("Az AI válasza időtúllépés miatt sikertelen. Próbálja újra.");
            } else {
                setAiError(`Hiba történt a feldolgozás során: ${err.message}`);
            }
        } finally {
            setIsAiLoading(false);
        }
    };

    // Válasz feldolgozása és beállítások alkalmazása
    const processAiResponse = (text) => {
        let cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
        const jsonMatch = cleanJson.match(/\{[\s\S]*\}/);
        if (jsonMatch) cleanJson = jsonMatch[0];

        try {
            const newSettings = JSON.parse(cleanJson);
            if (newSettings && typeof newSettings === 'object') {
                const updatedSettings = { ...settings, ...newSettings };
                setSettings(updatedSettings);
                pushToHistory(updatedSettings);
                setAiPrompt("");
            } else {
                throw new Error("Érvénytelen válaszformátum.");
            }
        } catch (e) {
            console.error("Hiba az adatok feldolgozásakor:", text);
            throw new Error("Az AI válasza nem értelmezhető.");
        }
    };

    return (
        <div className={`fixed inset-0 font-sans flex flex-col overflow-hidden transition-colors duration-500 ${isLightMode ? 'bg-[#f4f4f5] text-slate-900' : 'bg-[#09090b] text-zinc-100'}`}>

            <Header
                activeFile={activeFile}
                files={files}
                showLeftSidebar={showLeftSidebar}
                setShowLeftSidebar={setShowLeftSidebar}
                showRightSidebar={showRightSidebar}
                setShowRightSidebar={setShowRightSidebar}
                updatePreviewSize={updatePreviewSize}
                isProcessingBatch={isProcessingBatch}
                handleBulkWebP={handleBulkWebP}
                historyIndex={historyIndex}
                historyLength={history.length}
                undo={undo}
                redo={redo}
                compareMode={compareMode}
                setCompareMode={setCompareMode}
                isLightMode={isLightMode}
                setIsLightMode={setIsLightMode}
                fileInputRef={fileInputRef}
                handleFileUpload={handleFileUpload}
            />

            {/* Main Workspace */}
            <main className="flex-1 flex overflow-hidden relative select-none pt-20 pb-16 px-4 gap-4">
                {!activeFile ? (
                    <div onClick={() => fileInputRef.current?.click()} className="flex-1 flex flex-col items-center justify-center gap-8 cursor-pointer group animate-in fade-in zoom-in duration-500">
                        <div className="relative">
                            <div className="absolute inset-0 bg-pink-500/20 blur-3xl rounded-full group-hover:bg-pink-500/30 transition-all duration-700"></div>
                            <div className="w-40 h-40 glass-panel rounded-[2rem] flex items-center justify-center group-hover:scale-105 transition-all duration-500 border border-white/10 relative z-10">
                                <Upload className="w-16 h-16 text-pink-500 group-hover:text-pink-400 transition-colors" />
                            </div>
                        </div>
                        <div className="text-center space-y-2 relative z-10">
                            <h1 className="text-5xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-violet-500">PixiFlow Pro</h1>
                            <p className="text-slate-500 font-medium">Húzd ide a képeidet vagy használd a <span className="font-mono bg-zinc-500/10 px-1 rounded text-xs">Ctrl+V</span> kombinációt</p>
                        </div>

                        {/* Demo képek választója */}
                        <div className="absolute bottom-10 z-10 flex flex-col items-center gap-3">
                            <span className="text-xs font-bold uppercase tracking-widest text-white/40">Vagy próbáld ki ezeket</span>
                            <div className="flex gap-4">
                                {[
                                    { url: 'https://i.postimg.cc/ZRPQSBCB/wajid_hussain_ifj_Eb_N18R44_unsplash.jpg', name: 'demo_portrait.jpg', label: 'Portré' },
                                    { url: 'https://i.postimg.cc/j2sFdxfs/loan_7AIDE8Prv_A0_unsplash_(1).jpg', name: 'demo_landscape.jpg', label: 'Tájkép' },
                                    { url: 'https://i.postimg.cc/fywrTzdZ/raimond_klavins_g_AOtpkf_Hfss_unsplash.jpg', name: 'demo_architecture.jpg', label: 'Épület' }
                                ].map((demo, i) => (
                                    <div
                                        key={i}
                                        className="group/demo relative cursor-pointer overflow-hidden rounded-lg w-20 h-20 border border-white/10 hover:border-pink-500/50 transition-all hover:scale-110 shadow-lg"
                                        onClick={(e) => handleDemoLoad(demo.url, demo.name, e)}
                                    >
                                        <img src={demo.url} className="w-full h-full object-cover opacity-70 group-hover/demo:opacity-100 transition-opacity" alt={demo.label} />
                                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover/demo:opacity-100 transition-opacity">
                                            <span className="text-[10px] font-bold text-white bg-black/50 px-1 rounded">{demo.label}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : (
                    <>
                        {showLeftSidebar && (
                            <LeftSidebar
                                isLightMode={isLightMode}
                                aiPrompt={aiPrompt}
                                setAiPrompt={setAiPrompt}
                                handleAiEdit={handleAiEdit}
                                isAiLoading={isAiLoading}
                                aiError={aiError}
                                settings={settings}
                                setSettings={setSettings}
                                pushToHistory={pushToHistory}
                                updateDimension={updateDimension}
                                lockAspectRatio={lockAspectRatio}
                                setLockAspectRatio={setLockAspectRatio}
                                recipes={recipes}
                                isAiExpanded={isAiExpanded}
                                setIsAiExpanded={setIsAiExpanded}
                                isAdjustmentsExpanded={isAdjustmentsExpanded}
                                setIsAdjustmentsExpanded={setIsAdjustmentsExpanded}
                                isMorePresetsExpanded={isMorePresetsExpanded}
                                setIsMorePresetsExpanded={setIsMorePresetsExpanded}
                            />
                        )}

                        <MainCanvas
                            isLightMode={isLightMode}
                            isPanning={isPanning}
                            handleWheel={handleWheel}
                            handlePanStart={handlePanStart}
                            imageFrameRef={imageFrameRef}
                            panOffset={panOffset}
                            zoom={zoom}
                            compareMode={compareMode}
                            processedImgRef={processedImgRef}
                            processedUrl={processedUrl}
                            updatePreviewSize={updatePreviewSize}
                            comparePosition={comparePosition}
                            previewSize={previewSize}
                            activeFile={activeFile}
                            setIsDraggingSlider={setIsDraggingSlider}
                            setZoom={setZoom}
                            setPanOffset={setPanOffset}
                        />

                        {showRightSidebar && (
                            <RightSidebar
                                isLightMode={isLightMode}
                                settings={settings}
                                setSettings={setSettings}
                                pushToHistory={pushToHistory}
                                sizeStats={sizeStats}
                                handleDownload={handleDownload}
                                activeFileName={activeFile.name}
                                processedUrl={processedUrl}
                            />
                        )}
                    </>
                )}
            </main>

            <Filmstrip
                files={files}
                activeFileIndex={activeFileIndex}
                setActiveFileIndex={setActiveFileIndex}
                removeFile={removeFile}
            />
        </div>
    );
};

export default App;

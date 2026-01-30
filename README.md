# PixiFlow Pro

Modern, webes alapú képszerkesztő alkalmazás, amely Next.js alapokon nyugszik.
A projekt célja egy gyors, kliens oldali képmanipulációs eszköz biztosítása, amely mesterséges intelligencia támogatással is rendelkezik.

## Funkciók

*   **Képbetöltés:** Drag-and-drop támogatás, vágólap (Ctrl+V) kezelés.
*   **Szerkesztés:**
    *   Fényerő, Kontraszt, Telítettség, Elmosás állítása.
    *   Valós idejű előnézet.
    *   Előredefiniált szűrők (filterek).
*   **AI Funkciók:** Google Gemini alapú intelligens képmódosítás (pl. "tegyél rá napszemüveget").
*   **Exportálás:** JPG, PNG, WebP formátumok támogatása minőség állítással.
*   **Offline működés:** A képek feldolgozása nagyrészt a böngészőben történik (Canvas API).

## Telepítés és Futtatás

### Előfeltételek
*   Node.js (v18 vagy újabb)
*   npm

### Fejlesztői környezet indítása
```bash
npm install
npm run dev
```
Az alkalmazás elérhető lesz a `http://localhost:3000` címen.

### Éles verzió készítése (Build)
Az alkalmazás statikus fájlokat generál, amelyek bármilyen webszerveren (pl. Apache, Nginx) futtathatók.

```bash
npm run build
```
A kész fájlok az `out/` könyvtárba kerülnek.

## Konfiguráció
A projekt a `next.config.mjs` fájlban konfigurálható.
Jelenleg beállított `basePath`: `/pixi` (alkönyvtárba történő telepítéshez).

## Technológiák
*   **Keretrendszer:** Next.js (App Router)
*   **Stílus:** Tailwind CSS
*   **Ikonok:** Lucide React
*   **Logika:** React Hooks, Canvas API

# PixiFlow Pro - Használati Útmutató

Üdvözöljük a **PixiFlow Pro** alkalmazásban! Ez a modern, webes alapú képszerkesztő alkalmazás lehetővé teszi képek gyors és hatékony szerkesztését, effektek alkalmazását, sőt, mesterséges intelligencia (AI) segítségével történő javítását is.

## 1. Telepítés és Futtatás

Az alkalmazás futtatásához szükség van a **Node.js** környezetre.

**Lépések:**
1.  Nyissa meg a terminált a projekt könyvtárában.
2.  Telepítse a szükséges csomagokat:
    ```bash
    npm install
    ```
3.  Indítsa el a fejlesztői környezetet:
    ```bash
    npm run dev
    ```
4.  Az alkalmazás elérhetővé válik a böngészőben a `http://localhost:3000` címen.

## 2. Képfeltöltés

Képeket kétféle módon adhat hozzá a munkaterülethez:
*   **Húzd és ejtsd (Drag & Drop):** Egyszerűen húzza be a képfájlokat a számítógépéről az alkalmazás ablakába.
*   **Beillesztés (Paste):** Nyomja meg a `Ctrl+V` (vagy Mac-en `Cmd+V`) billentyűkombinációt, ha van vágólapra másolt képe.
*   **Kattintás:** Kattintson a kezdőképernyő közepén lévő ikonra a fájlkezelő megnyitásához.

## 3. A Felület Felépítése

Az alkalmazás három fő részre tagolódik:

### Bal Oldalsáv (Eszközök)
Itt találhatók a szerkesztési funkciók:
*   **AI Mágus:** Írja le szövegesen, mit szeretne változtatni a képen (pl. "legyen filmszerű", "javítsd a fényeket"), és az AI automatikusan beállítja a paramétereket.
*   **Beállítások:** Manuális csúszkák a fényerő, kontraszt, telítettség, stb. finomhangolásához.
*   **Presetek:** Előre definiált szűrők (pl. Cinematic, Black & White) egykattintásos alkalmazása.
*   **Méret és Formátum:** A kimeneti kép méretének és típusának (JPG, PNG, WebP) beállítása.

### Középső Terület (Vászon)
Itt látható az éppen szerkesztett kép.
*   **Nézetek:** A felső sávban válthat az "Osztott" (Split) és "Egymás mellett" (Side-by-side) nézetek között.
*   **Zoom:** Az egér görgőjével nagyíthat és kicsinyíthet.
*   **Mozgatás:** Ha belenagyított, az egér bal gombjával húzhatja a képet.

### Jobb Oldalsáv (Exportálás)
Az elkészült mű mentése.
*   Láthatja az eredeti és a feldolgozott kép méretét.
*   A **"Letöltés"** gombra kattintva mentheti a kész képet.

## 4. AI Mágus Használata

Ez az alkalmazás egyik legkülönlegesebb funkciója.
1.  Nyissa le az **"AI Mágus"** panelt a bal oldalon.
2.  Írja be az utasítást a mezőbe (pl. "naplementés hangulat", "több kontraszt").
3.  Kattintson az **"AI Varázslat"** gombra.
4.  Várjon pár másodpercet, amíg a rendszer feldolgozza a kérést és alkalmazza a beállításokat.

## 5. Tömeges Konvertálás

Ha több képet is behúzott az alsó filmszalagra, a felső menüsorban található ikonnal (kötegelt ikon) egyszerre konvertálhatja az összeset optimalizált WebP formátumra.

---
*Készítette: [Balogh Tamás]*
*Dátum: 2026. január 30.*

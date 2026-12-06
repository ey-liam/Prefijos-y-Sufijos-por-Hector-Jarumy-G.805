/* =======================================================================
       1. ESTADO INICIAL (INICIA CON 0 TARJETAS Y SIN FOTO PRECARGADA)
       ======================================================================= */
    const STORAGE_KEY = 'prefijos_sufijos_etimos_custom_v3';

    const DEFAULT_TEXTS = {
      autoSaveBadge: 'Guardado automático activo',
      freeEditLabel: 'Edición Libre en Página: OFF',
      copyLinkBtnText: 'Copiar liga',
      topDownloadBtnText: 'Descargar resultados',
      pageTitle: 'Prefijos y Sufijos por Héctor & Jarumy G.805',
      headerChipText: 'Solo prefijos y sufijos',
      pageSubtitle: 'Espacio personalizable para crear y memorizar prefijos y sufijos de origen latino',
      navMainText: 'Página Principal',
      navEditorText: 'Modo Editor (Tarjetas y Diseño)',
      navPlayText: 'Actividad Interactiva',
      creatorsCardTitle: 'Creadores y Foto del Equipo',
      groupName: 'G.805',
      photoEmptyText: 'Sube tu foto aquí (Clic o arrastrar)',
      photoChangeBadge: 'Cambiar foto',
      uploadPhotoBtnText: 'Subir foto',
      rotatePhotoBtnText: 'Rotar 90°',
      clearPhotoBtnText: 'Quitar',
      creatorsLabelText: 'Nombre(s)',
      creatorsName: 'Héctor & Jarumy',
      notesLabelText: 'Notas del equipo',
      teamNotes: 'Personaliza tus datos y evidencias para la actividad.',
      musicSectionTitle: 'Música y Ambiente de Estudio',
      musicSectionSubtitle: 'Sincronizada con la página principal y el memorama',
      mainBadgeText: 'Página Principal',
      welcomeHeading: 'Holaa ¿Esta list@ para practicar?',
      statCardsLabel: 'Tarjetas listas',
      statPhotoLabel: 'Foto del equipo',
      statAudioLabel: 'Audio activo',
      ctaGoEditorText: '+ Ir a crear mis tarjetas y editar diseño',
      ctaGoPlayText: 'Abrir Actividad Interactiva (Memorama)',
      ctaDownloadMainText: 'Descargar resultados',
      previewCardsTitle: 'Tus tarjetas creadas',
      previewManageLinkText: 'Administrar en Modo Editor',
      editorBlock1Title: '1. Enlace, títulos, foto y datos de creadores',
      editorBlock1Desc: 'Modifica cualquier campo; todo se guarda automáticamente.',
      exportHtmlBtnText: 'Descargar resultados',
      labelLinkField: 'Liga / Enlace editable',
      labelTitleField: 'Título de la página',
      labelSubtitleField: 'Subtítulo',
      labelCreatorsField: 'Creador(es)',
      labelGroupField: 'Grupo',
      labelNotesField: 'Notas del equipo / Descripción',
      editorBlock2Title: '2. Diseño visual completo',
      editorBlock2Desc: 'Personaliza colores individuales, enlaces, tipografía, tamaño base, radio de bordes y sombras.',
      editorBlock3Title: '3. Creador de tarjetas de prefijos y sufijos',
      editorBlock3Desc: 'Inicia vacío (0 tarjetas) para que tú crees cada ficha desde cero. Solo prefijos y sufijos (sin pseudodesinencias).',
      newCardFormHeading: 'Nueva ficha (Prefijo o Sufijo)',
      labelNewTerm: 'Prefijo o sufijo *',
      labelNewMeaning: 'Significado *',
      labelNewCategory: 'Categoría (editable)',
      labelNewExample: 'Ejemplo o nota',
      addCardBtnText: '+ Agregar tarjeta',
      playBadgeText: 'Actividad Interactiva',
      playHeadingText: 'Practica y memoriza tus tarjetas',
      modeMemoramaLabel: 'Memorama',
      modeFlashcardsLabel: 'Flashcards',
      modeQuizLabel: 'Quiz Rápido',
      playMusicHeading: 'Música durante la actividad / Memorama',
      playMusicSyncNote: 'Sincronizada con la página principal',
      trackTitlePrefix: 'Pista:',
      ambientBtnText: '♪ Ambiente suave',
      loopLabelPrefix: 'Bucle',
      volumeLabelText: 'Volumen',
      uploadAudioBtnText: 'Subir audio (MP3 / WAV / OGG)',
      useUrlBtnText: 'Usar URL',
      footerText: 'Prefijos y sufijos étimos • Espacio editable para memorización y evidencias de autoría'
    };

    const TEXT_FIELD_LABELS = {
      autoSaveBadge: 'Indicador de guardado',
      freeEditLabel: 'Botón Edición Libre',
      copyLinkBtnText: 'Botón copiar liga',
      topDownloadBtnText: 'Botón descargar superior',
      pageTitle: 'Título principal',
      headerChipText: 'Etiqueta superior',
      pageSubtitle: 'Subtítulo principal',
      navMainText: 'Pestaña Página Principal',
      navEditorText: 'Pestaña Modo Editor',
      navPlayText: 'Pestaña Actividad Interactiva',
      creatorsCardTitle: 'Título tarjeta creadores',
      groupName: 'Etiqueta de grupo',
      photoEmptyText: 'Texto sin foto',
      photoChangeBadge: 'Texto al pasar cursor en foto',
      uploadPhotoBtnText: 'Botón subir foto',
      rotatePhotoBtnText: 'Botón rotar foto',
      clearPhotoBtnText: 'Botón quitar foto',
      creatorsLabelText: 'Etiqueta Nombre(s)',
      creatorsName: 'Nombres de creadores',
      notesLabelText: 'Etiqueta Notas',
      teamNotes: 'Notas del equipo',
      musicSectionTitle: 'Título música principal',
      musicSectionSubtitle: 'Subtítulo música principal',
      mainBadgeText: 'Etiqueta Página Principal',
      welcomeHeading: 'Saludo de bienvenida',
      statCardsLabel: 'Métrica tarjetas',
      statPhotoLabel: 'Métrica foto',
      statAudioLabel: 'Métrica audio',
      ctaGoEditorText: 'Botón ir al editor',
      ctaGoPlayText: 'Botón ir a actividad',
      ctaDownloadMainText: 'Botón descargar en inicio',
      previewCardsTitle: 'Título vista previa fichas',
      previewManageLinkText: 'Enlace administrar en editor',
      editorBlock1Title: 'Bloque 1 del editor',
      editorBlock1Desc: 'Descripción bloque 1',
      exportHtmlBtnText: 'Botón exportar HTML',
      labelLinkField: 'Campo liga',
      labelTitleField: 'Campo título',
      labelSubtitleField: 'Campo subtítulo',
      labelCreatorsField: 'Campo creadores',
      labelGroupField: 'Campo grupo',
      labelNotesField: 'Campo notas',
      editorBlock2Title: 'Bloque 2 diseño',
      editorBlock2Desc: 'Descripción bloque 2',
      editorBlock3Title: 'Bloque 3 tarjetas',
      editorBlock3Desc: 'Descripción bloque 3',
      newCardFormHeading: 'Encabezado nueva ficha',
      labelNewTerm: 'Etiqueta término',
      labelNewMeaning: 'Etiqueta significado',
      labelNewCategory: 'Etiqueta categoría',
      labelNewExample: 'Etiqueta ejemplo',
      addCardBtnText: 'Botón agregar tarjeta',
      playBadgeText: 'Etiqueta Actividad Interactiva',
      playHeadingText: 'Título Actividad Interactiva',
      modeMemoramaLabel: 'Modo Memorama',
      modeFlashcardsLabel: 'Modo Flashcards',
      modeQuizLabel: 'Modo Quiz Rápido',
      playMusicHeading: 'Título música en juego',
      playMusicSyncNote: 'Nota sincronía música',
      trackTitlePrefix: 'Prefijo de pista',
      ambientBtnText: 'Botón ambiente suave',
      loopLabelPrefix: 'Etiqueta bucle',
      volumeLabelText: 'Etiqueta volumen',
      uploadAudioBtnText: 'Botón subir audio',
      useUrlBtnText: 'Botón usar URL',
      footerText: 'Texto del pie de página'
    };

    const THEME_PRESETS = [
      {
        id: 'lavanda',
        name: 'Lavanda & Índigo',
        primaryColor: '#1e1b4b',
        accentColor: '#6d28d9',
        linkColor: '#1d4ed8',
        bgColor: '#f5f3ff',
        surfaceColor: '#ffffff',
        textPrimaryColor: '#0f172a',
        textSecondaryColor: '#475569',
        borderColor: '#ddd6fe',
        softColor: '#ede9fe',
        textAccent: '#5b21b6'
      },
      {
        id: 'miel',
        name: 'Terracota & Miel',
        primaryColor: '#431407',
        accentColor: '#c2410c',
        linkColor: '#0369a1',
        bgColor: '#fffbf5',
        surfaceColor: '#ffffff',
        textPrimaryColor: '#29150c',
        textSecondaryColor: '#785544',
        borderColor: '#fed7aa',
        softColor: '#ffedd5',
        textAccent: '#9a3412'
      },
      {
        id: 'bosque',
        name: 'Bosque & Menta',
        primaryColor: '#064e3b',
        accentColor: '#059669',
        linkColor: '#0284c7',
        bgColor: '#f2fbf7',
        surfaceColor: '#ffffff',
        textPrimaryColor: '#062e23',
        textSecondaryColor: '#43695c',
        borderColor: '#a7f3d0',
        softColor: '#d1fae5',
        textAccent: '#065f46'
      },
      {
        id: 'marino',
        name: 'Azul Marino',
        primaryColor: '#0f172a',
        accentColor: '#2563eb',
        linkColor: '#1d4ed8',
        bgColor: '#f4f8ff',
        surfaceColor: '#ffffff',
        textPrimaryColor: '#0f172a',
        textSecondaryColor: '#475569',
        borderColor: '#bfdbfe',
        softColor: '#dbeafe',
        textAccent: '#1e40af'
      }
    ];

    const FONT_MAP = {
      jakarta: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
      fredoka: "'Fredoka', 'Inter', system-ui, sans-serif",
      lora: "'Lora', Georgia, serif",
      caveat: "'Caveat', cursive"
    };

    const SHADOW_MAP = {
      soft: '0 8px 24px -10px rgba(30, 27, 75, 0.14)',
      none: 'none',
      strong: '0 14px 30px -10px rgba(15, 23, 42, 0.24)'
    };

    
    /* Foto protegida de Héctor & Jarumy: no se puede quitar */
    const PROTECTED_PHOTO = (window.__PRELOADED_CUSTOM_STATE__ && window.__PRELOADED_CUSTOM_STATE__.photoDataUrl) || '';
    const PHOTO_PROTECTED = true;

    const DEFAULT_STATE = {
      linkUrl: 'https://ey-liam.github.io/Prefijos-y-Sufijos-por-Hector-Jarumy-G.805/',
      texts: { ...DEFAULT_TEXTS },
      photoDataUrl: '',
      photoRotation: 0,
      photoShape: 'circle',
      photoZoom: 100,
      presetId: 'lavanda',
      primaryColor: '#1e1b4b',
      accentColor: '#6d28d9',
      linkColor: '#1d4ed8',
      bgColor: '#f5f3ff',
      surfaceColor: '#ffffff',
      textPrimaryColor: '#0f172a',
      textSecondaryColor: '#475569',
      borderColor: '#ddd6fe',
      softColor: '#ede9fe',
      textAccent: '#5b21b6',
      fontKey: 'jakarta',
      baseFontSize: 16,
      borderRadiusPx: 20,
      shadowKey: 'soft',
      cards: [], // Inicia vacío: 0 fichas
      audio: {
        mode: 'ambient', // 'none' | 'ambient' | 'file' | 'url'
        trackTitle: 'Melodía ambiental de estudio',
        trackName: 'Sin pista cargada',
        customUrl: '',
        volume: 0.65,
        loop: true,
        isPlaying: false,
        muted: false
      }
    };

    let state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    let activeSection = 'main'; // 'main' | 'editor' | 'play'
    let activeStudyMode = 'memorama'; // 'memorama' | 'flashcards' | 'quiz'
    let freePageEditEnabled = false;

    // Estado del juego Memorama
    const memo = {
      deck: [],
      flippedIndices: [],
      matchedPairIds: [],
      moves: 0,
      seconds: 0,
      timerId: null,
      locked: false,
      soundEnabled: true
    };

    // Estado de Flashcards y Quiz
    const study = {
      fcIndex: 0,
      fcFlipped: false,
      quizIndex: 0,
      quizAnswered: false,
      quizChosenIndex: null,
      quizCorrectCount: 0,
      quizOrder: [],
      quizOptions: []
    };

    const htmlAudio = new Audio();
    let localObjectUrl = null;
    let ambientCtx = null;
    let ambientGain = null;
    let ambientInterval = null;

    /* =======================================================================
       2. INICIALIZACIÓN, GUARDADO AUTOMÁTICO Y EDICIÓN LIBRE EN PÁGINA
       ======================================================================= */
    function init() {
      // Guardado automático: al abrir, restaura lo guardado (cookies/localStorage); si no hay nada, usa el estado inicial
      const savedRaw = storageGet(STORAGE_KEY);
      if (savedRaw) {
        try { state = mergeState(DEFAULT_STATE, JSON.parse(savedRaw)); }
        catch (e) { console.warn('Guardado local corrupto, se ignora:', e); }
      } else if (window.__PRELOADED_CUSTOM_STATE__) {
        state = mergeState(DEFAULT_STATE, window.__PRELOADED_CUSTOM_STATE__);
      }

      htmlAudio.loop = Boolean(state.audio.loop);
      htmlAudio.volume = Number(state.audio.volume ?? 0.65);

      mountMusicPlayers();
      bindFreePageEditClickListener();
      applyDesignSettings();
      renderThemePresetButtons();
      syncAllInputsAndViews();
      renderLabelsManager();
      switchSection('main');
      applyAmbientDefault();
    }

    function mergeState(base, incoming) {
      const mergedTexts = {
        ...base.texts,
        ...(incoming?.texts || {})
      };

      const cleanState = {
        ...base,
        ...(incoming || {}),
        texts: mergedTexts,
        cards: Array.isArray(incoming?.cards) ? incoming.cards : [],
        audio: {
          ...base.audio,
          ...(incoming?.audio || {}),
          isPlaying: false
        }
      };

      if (PHOTO_PROTECTED && !cleanState.photoDataUrl && PROTECTED_PHOTO) { cleanState.photoDataUrl = PROTECTED_PHOTO; }

      if (!cleanState.texts.creatorsName || String(cleanState.texts.creatorsName).trim() === '') { cleanState.texts.creatorsName = 'Héctor & Jarumy'; }
      // Migrar datos antiguos + remarcar siempre los nombres de Héctor & Jarumy G.805
      {
        const _n = String(cleanState.texts.creatorsName || '').trim();
        if (_n === 'Jarumy & Héctor' || _n === 'Jarumy & Hector' || _n === 'Hector & Jarumy') cleanState.texts.creatorsName = 'Héctor & Jarumy';
        const _g = String(cleanState.texts.groupName || '').trim();
        if (_g === '505' || _g === 'Grupo505' || _g === 'Grupo 505') cleanState.texts.groupName = 'G.805';
        if (cleanState.texts.pageTitle === 'Prefijos y sufijos étimos') cleanState.texts.pageTitle = 'Prefijos y Sufijos por Héctor & Jarumy G.805';
      }

      if (!cleanState.texts.welcomeHeading || String(cleanState.texts.welcomeHeading).trim() === '') {
        cleanState.texts.welcomeHeading = 'Holaa ¿Esta list@ para practicar?';
      }
      {
        const _v = String(cleanState.linkUrl || '').trim();
        if (!_v || _v.includes('https://ey-liam.github.io/Prefijos-y-Sufijos-por-Hector-Jarumy-G.805/') || _v.includes('estudio.interactivo') || _v.includes('ey-liam.github.io/prefijos-sufijos-etimos') || _v.includes('prefijos-y-sufijos-etimos-mugrosas') || _v.includes('prefijos-y-sufijos-etimos-bymugrosas')) {
          cleanState.linkUrl = 'https://ey-liam.github.io/Prefijos-y-Sufijos-por-Hector-Jarumy-G.805/';
        }
      }

      return cleanState;
    }

    
    /* ---------- Persistencia por COOKIES (+ fallback localStorage) ---------- */
    const COOKIE_MAX = 3000;
    const COOKIE_MAX_AGE = 60 * 60 * 24 * 365 * 5; // 5 años

    function _getCookieRaw(name) {
      const parts = document.cookie ? document.cookie.split('; ') : [];
      for (const part of parts) {
        const eq = part.indexOf('=');
        const k = eq >= 0 ? part.slice(0, eq) : part;
        if (k === name) return eq >= 0 ? part.slice(eq + 1) : '';
      }
      return null;
    }
    function _getCookie(name) {
      const v = _getCookieRaw(name);
      if (v == null) return null;
      try { return decodeURIComponent(v); } catch (e) { return v; }
    }
    function _setCookie(name, value, maxAge) {
      document.cookie = name + '=' + encodeURIComponent(value) + ';path=/;max-age=' + maxAge + ';SameSite=Lax';
    }
    function _clearCookie(name) { document.cookie = name + '=;path=/;max-age=0'; }

    function storageSet(key, value) {
      value = String(value);
      // fallback silencioso
      try { localStorage.setItem(key, value); } catch (e) {}
      // limpiar cookies antiguas
      const oldCount = Number(_getCookieRaw(key + '.n') || 0);
      for (let i = 0; i < oldCount + 8; i++) _clearCookie(key + '.' + i);
      _clearCookie(key + '.n'); _clearCookie(key);
      const enc = encodeURIComponent(value);
      try {
        if (enc.length <= COOKIE_MAX) {
          _setCookie(key, value, COOKIE_MAX_AGE);
        } else {
          const chunks = [];
          for (let i = 0; i < enc.length; i += COOKIE_MAX) chunks.push(enc.slice(i, i + COOKIE_MAX));
          document.cookie = key + '.n=' + chunks.length + ';path=/;max-age=' + COOKIE_MAX_AGE + ';SameSite=Lax';
          chunks.forEach((c, i) => { document.cookie = key + '.' + i + '=' + c + ';path=/;max-age=' + COOKIE_MAX_AGE + ';SameSite=Lax'; });
        }
      } catch (e) { /* fallback localStorage ya aplicado */ }
    }

    function storageGet(key) {
      // 1) cookies
      const single = _getCookie(key);
      if (single != null && single !== '') return single;
      const n = Number(_getCookieRaw(key + '.n') || 0);
      if (n > 0) {
        let enc = ''; let ok = true;
        for (let i = 0; i < n; i++) { const c = _getCookieRaw(key + '.' + i); if (c == null) { ok = false; break; } enc += c; }
        if (ok && enc !== '') { try { return decodeURIComponent(enc); } catch (e) { return enc; } }
      }
      // 2) localStorage
      try { const ls = localStorage.getItem(key); if (ls != null) return ls; } catch (e) {}
      return null;
    }

    function saveToStorage() {
      try {
        const toSave = {
          ...state,
          audio: {
            ...state.audio,
            isPlaying: false
          }
        };
        storageSet(STORAGE_KEY, JSON.stringify(toSave));
      } catch (err) {
        showBanner('Aviso: el almacenamiento local está lleno (prueba una imagen más ligera).', true);
      }
    }

    function showBanner(msg, isError = false) {
      const el = document.getElementById('statusBanner');
      if (!el) return;
      el.textContent = msg;
      el.className = isError
        ? 'fixed bottom-5 right-5 z-50 max-w-sm rounded-2xl px-4 py-3 text-xs sm:text-sm font-bold shadow-lg border bg-rose-600 text-white border-rose-700 animate-pop'
        : 'fixed bottom-5 right-5 z-50 max-w-sm rounded-2xl px-4 py-3 text-xs sm:text-sm font-bold shadow-lg border bg-slate-900 text-white border-slate-700 animate-pop';
      el.classList.remove('hidden');
      clearTimeout(window.__bannerTimer);
      window.__bannerTimer = setTimeout(() => {
        el.classList.add('hidden');
      }, 3000);
    }

    // Interruptor global: Edición Libre en Página
    function toggleFreePageEdit() {
      freePageEditEnabled = !freePageEditEnabled;
      document.body.classList.toggle('free-edit-active', freePageEditEnabled);

      const btn = document.getElementById('freeEditToggleBtn');
      const dot = document.getElementById('freeEditDot');
      if (btn) btn.setAttribute('aria-pressed', String(freePageEditEnabled));

      if (freePageEditEnabled) {
        state.texts.freeEditLabel = 'Edición Libre en Página: ON';
        if (btn) btn.className = 'px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition-all flex items-center gap-1.5 bg-amber-300 border-amber-500 text-slate-950 shadow-2xs';
        if (dot) dot.className = 'w-2 h-2 rounded-full bg-emerald-700 animate-pulse';
        showBanner('Edición Libre activada: haz clic en cualquier texto de la página para editarlo.');
      } else {
        state.texts.freeEditLabel = 'Edición Libre en Página: OFF';
        if (btn) btn.className = 'px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition-all flex items-center gap-1.5 bg-white border-slate-300 text-slate-700 hover:bg-slate-50';
        if (dot) dot.className = 'w-2 h-2 rounded-full bg-slate-400';
      }

      syncAllInputsAndViews();
      renderLabelsManager();
      saveToStorage();
    }

    function bindFreePageEditClickListener() {
      document.addEventListener('click', (event) => {
        if (!freePageEditEnabled) return;
        if (event.target.closest('.inline-free-editor')) return;

        const target = event.target.closest('[data-editable-key]');
        if (!target) return;

        const key = target.getAttribute('data-editable-key');
        if (!key || !Object.prototype.hasOwnProperty.call(state.texts, key)) return;

        if (target.closest('button, a')) {
          event.preventDefault();
          event.stopPropagation();
        }

        openInlineTextEditor(target, key);
      }, true);
    }

    function openInlineTextEditor(element, key) {
      if (element.querySelector('.inline-free-editor')) return;

      const originalText = state.texts[key] ?? '';
      const input = document.createElement('input');
      input.type = 'text';
      input.value = originalText;
      input.className = 'inline-free-editor';
      input.setAttribute('aria-label', `Editar ${TEXT_FIELD_LABELS[key] || key}`);

      let committed = false;

      const commitEdit = () => {
        if (committed) return;
        committed = true;
        const nextVal = input.value;
        state.texts[key] = nextVal;
        if (input.parentNode === element) {
          element.removeChild(input);
        }
        syncAllInputsAndViews();
        renderLabelsManager();
        saveToStorage();
      };

      const cancelEdit = () => {
        if (committed) return;
        committed = true;
        if (input.parentNode === element) {
          element.removeChild(input);
        }
        syncAllInputsAndViews();
      };

      input.addEventListener('click', (e) => e.stopPropagation());
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          e.stopPropagation();
          commitEdit();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          cancelEdit();
        }
      });
      input.addEventListener('blur', commitEdit);

      element.textContent = '';
      element.appendChild(input);
      input.focus();
      input.select();
    }

    /* =======================================================================
       3. NAVEGACIÓN ENTRE PÁGINA PRINCIPAL, MODO EDITOR Y ACTIVIDAD
       ======================================================================= */
    function switchSection(sectionName) {
      activeSection = sectionName;

      ['main', 'editor', 'play'].forEach((name) => {
        const panel = document.getElementById(`section-${name}`);
        const btn = document.getElementById(`navBtn-${name}`);
        if (panel) panel.classList.toggle('hidden', name !== sectionName);
        if (btn) {
          btn.className = name === sectionName
            ? 'nav-pill px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all btn-accent shadow-2xs'
            : 'nav-pill px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all text-slate-700 hover:bg-white';
        }
      });

      if (sectionName === 'main') {
        renderMainPreviewCards();
      } else if (sectionName === 'editor') {
        renderEditorCardsList();
        renderLabelsManager();
      } else if (sectionName === 'play') {
        renderStudyModeStage();
      }
    }

    /* =======================================================================
       4. ENLACE EDITABLE VISIBLE, TEXTOS Y DATOS DE CREADORES
       ======================================================================= */
    function syncLinkFromInput(value) {
      state.linkUrl = value;
      refreshLinkDisplays(value);
      const topInput = document.getElementById('topLinkInput');
      const editField = document.getElementById('editLinkField');
      if (topInput && document.activeElement !== topInput) topInput.value = value;
      if (editField && document.activeElement !== editField) editField.value = value;
      saveToStorage();
    }

    function normalizeAndSaveLink(rawValue) {
      const trimmed = String(rawValue || '').trim();
      if (!trimmed) {
        state.linkUrl = 'https://ey-liam.github.io/Prefijos-y-Sufijos-por-Hector-Jarumy-G.805/';
      } else if (!/^https?:\/\//i.test(trimmed) && !trimmed.startsWith('/')) {
        state.linkUrl = `https://${trimmed}`;
      } else {
        state.linkUrl = trimmed;
      }
      syncLinkFromInput(state.linkUrl);
    }

    function refreshLinkDisplays(rawLink) {
      const displayStr = String(rawLink || '').trim() || 'https://ey-liam.github.io/Prefijos-y-Sufijos-por-Hector-Jarumy-G.805/';
      const safeHref = /^https?:\/\//i.test(displayStr) || displayStr.startsWith('/') ? displayStr : `https://${displayStr}`;

      const topText = document.getElementById('topLinkVisibleText');
      const topAnchor = document.getElementById('topLinkAnchor');
      const footerAnchor = document.getElementById('footerLinkAnchor');

      if (topText) topText.textContent = displayStr;
      if (topAnchor) topAnchor.setAttribute('href', safeHref);
      if (footerAnchor) {
        footerAnchor.textContent = displayStr;
        footerAnchor.setAttribute('href', safeHref);
      }
    }

    function getSlugFromLink() {
      const clean = String(state.linkUrl || 'prefijos-y-sufijos-etimos-mugrosas')
        .replace(/^https?:\/\/[^/]+/i, '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/^-+|-+$/g, '');
      return clean || 'prefijos-y-sufijos-etimos-mugrosas';
    }

    async function copyCurrentLink() {
      const val = state.linkUrl || 'https://ey-liam.github.io/Prefijos-y-Sufijos-por-Hector-Jarumy-G.805/';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(val); showBanner('Enlace copiado al portapapeles.'); return; }
      } catch (e) {}
      const temp = document.createElement('input');
      temp.value = val; temp.style.position = 'fixed'; temp.style.opacity = '0';
      document.body.appendChild(temp); temp.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(temp);
      showBanner('Enlace copiado al portapapeles.');
    }

    function updateProfileField(key, value) {
      state[key] = value;
      if (['fontKey', 'baseFontSize', 'borderRadiusPx', 'shadowKey', 'photoShape', 'photoZoom'].includes(key)) {
        applyDesignSettings();
      }
      syncAllInputsAndViews();
      saveToStorage();
    }

    function updateTextKey(key, value) {
      state.texts[key] = value;
      syncAllInputsAndViews();
      saveToStorage();
    }

    function resetEditableTextsToDefault() {
      state.texts = { ...DEFAULT_TEXTS };
      syncAllInputsAndViews();
      renderLabelsManager();
      saveToStorage();
      showBanner('Todos los textos y etiquetas se restablecieron.');
    }

    function syncAllInputsAndViews() {
      document.title = state.texts.pageTitle || 'Prefijos y Sufijos por Héctor & Jarumy G.805';

      // Sincronizar todos los elementos con data-editable-key
      document.querySelectorAll('[data-editable-key]').forEach((el) => {
        if (el.querySelector('.inline-free-editor')) return;
        const key = el.getAttribute('data-editable-key');
        if (key && Object.prototype.hasOwnProperty.call(state.texts, key)) {
          el.textContent = state.texts[key];
        }
      });

      refreshLinkDisplays(state.linkUrl);

      const topLink = document.getElementById('topLinkInput');
      if (topLink && document.activeElement !== topLink) topLink.value = state.linkUrl;

      const editLink = document.getElementById('editLinkField');
      if (editLink && document.activeElement !== editLink) editLink.value = state.linkUrl;

      const fieldMap = [
        ['editTitleField', state.texts.pageTitle],
        ['editSubtitleField', state.texts.pageSubtitle],
        ['editCreatorsField', state.texts.creatorsName],
        ['editGroupField', state.texts.groupName],
        ['editNotesField', state.texts.teamNotes],
        ['photoUrlInput', state.photoDataUrl && state.photoDataUrl.startsWith('http') ? state.photoDataUrl : '']
      ];
      fieldMap.forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (el && document.activeElement !== el) el.value = val || '';
      });

      const shapeSel = document.getElementById('photoShapeSelect');
      if (shapeSel) shapeSel.value = state.photoShape || 'circle';

      const zoomRange = document.getElementById('photoZoomRange');
      const zoomLabel = document.getElementById('photoZoomLabel');
      const zoomVal = Number(state.photoZoom || 100);
      if (zoomRange) zoomRange.value = String(zoomVal);
      if (zoomLabel) zoomLabel.textContent = `${zoomVal}%`;

      const count = state.cards.length;
      document.getElementById('mainCardCounter').textContent = `${count} ${count === 1 ? 'tarjeta creada' : 'tarjetas creadas'}`;
      document.getElementById('statCardsCount').textContent = String(count);
      document.getElementById('editorCardsCountBadge').textContent = `${count} ${count === 1 ? 'tarjeta' : 'tarjetas'}`;

      const photoStatusEl = document.getElementById('statPhotoStatus');
      photoStatusEl.textContent = state.photoDataUrl ? 'Foto cargada ✓' : 'Pendiente de subir';

      syncPhotoUI();
      syncMusicUI();
    }

    function renderLabelsManager() {
      const container = document.getElementById('labelsManagerGrid');
      if (!container) return;

      const keys = Object.keys(DEFAULT_TEXTS);
      container.innerHTML = keys.map((key) => {
        const label = TEXT_FIELD_LABELS[key] || key;
        const val = state.texts[key] ?? '';
        return `
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <label class="block text-[11px] font-bold text-sec-custom">${escapeHtml(label)}</label>
            <input
              type="text"
              value="${escapeAttr(val)}"
              oninput="updateTextKey('${key}', this.value)"
              class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-main-custom ring-custom"
            />
          </div>
        `;
      }).join('');
    }

    /* =======================================================================
       5. FOTO DE CREADORES: SUBIR, URL, ARRASTRAR, ROTAR, ZOOM Y FORMA
       ======================================================================= */
    function openPhotoPicker() {
      document.getElementById('creatorPhotoInput').click();
    }

    function syncPhotoUI() {
      const area = document.getElementById('photoDropArea');
      const img = document.getElementById('creatorPhotoPreview') || document.getElementById('creatorPhotoImg');
      const emptyBox = document.getElementById('creatorPhotoEmptyState');
      const rotateBtn = document.getElementById('rotatePhotoBtn');
      const clearBtn = document.getElementById('clearPhotoBtn'); // puede no existir (foto protegida)
      const degLabel = document.getElementById('photoDegLabel');

      const deg = Number(state.photoRotation || 0) % 360;
      const zoomFactor = Number(state.photoZoom || 100) / 100;
      const isSquare = state.photoShape === 'rounded';

      if (area) {
        area.classList.remove('rounded-full', 'rounded-3xl');
        area.classList.add(isSquare ? 'rounded-3xl' : 'rounded-full');
      }

      if (degLabel) degLabel.textContent = `${deg}°`;

      if (state.photoDataUrl) {
        if (img) {
          img.src = state.photoDataUrl;
          const rotScale = deg % 180 !== 0 ? 1.12 : 1;
          img.style.transform = `rotate(${deg}deg) scale(${(rotScale * zoomFactor).toFixed(3)})`;
          img.classList.remove('hidden');
        }
        if (emptyBox) emptyBox.classList.add('hidden');
        if (rotateBtn) rotateBtn.classList.remove('hidden');
        if (clearBtn) clearBtn.classList.remove('hidden');
      } else {
        if (img) { img.removeAttribute('src'); img.classList.add('hidden'); }
        if (emptyBox) emptyBox.classList.remove('hidden');
        if (rotateBtn) rotateBtn.classList.add('hidden');
        if (clearBtn) clearBtn.classList.add('hidden');
      }
    }

    function loadCreatorPhotoFile(file) {
      if (!file || !file.type.startsWith('image/')) {
        showBanner('Selecciona un archivo de imagen válido.', true);
        return;
      }

      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 480;
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w > h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          canvas.getContext('2d').drawImage(img, 0, 0, w, h);

          state.photoDataUrl = canvas.toDataURL('image/webp', 0.86);
          state.photoRotation = 0;
          syncAllInputsAndViews();
          saveToStorage();
          showBanner('¡Foto cargada en la sección de creadores!');
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    }

    function setPhotoFromUrl(url) {
      const clean = String(url || '').trim();
      state.photoDataUrl = clean;
      state.photoRotation = 0;
      syncPhotoUI();
      const statusEl = document.getElementById('statPhotoStatus');
      if (statusEl) statusEl.textContent = state.photoDataUrl ? 'Foto cargada ✓' : 'Pendiente de subir';
      saveToStorage();
    }

    function handleCreatorPhotoFile(event) {
      const file = event.target.files?.[0];
      if (file) loadCreatorPhotoFile(file);
      event.target.value = '';
    }

    function onPhotoDragOver(e) {
      e.preventDefault();
      document.getElementById('photoDropArea').classList.add('ring-4', 'ring-purple-200');
    }

    function onPhotoDragLeave(e) {
      e.preventDefault();
      document.getElementById('photoDropArea').classList.remove('ring-4', 'ring-purple-200');
    }

    function onPhotoDrop(e) {
      e.preventDefault();
      document.getElementById('photoDropArea').classList.remove('ring-4', 'ring-purple-200');
      const file = e.dataTransfer?.files?.[0];
      if (file) loadCreatorPhotoFile(file);
    }

    function rotateCreatorPhoto() {
      state.photoRotation = (Number(state.photoRotation || 0) + 90) % 360;
      syncPhotoUI();
      saveToStorage();
    }

    function clearCreatorPhoto() {
      // Foto protegida: no se permite quitar la foto de Héctor & Jarumy
      if (PHOTO_PROTECTED) { showBanner('La foto de Héctor & Jarumy no se puede quitar.'); return; }
    }

    /* =======================================================================
       6. DISEÑO GRANULAR: PALETAS + COLORES (INCLUYENDO ENLACES) + FUENTE
       ======================================================================= */
    function renderThemePresetButtons() {
      const container = document.getElementById('themePresetButtons');
      if (!container) return;
      container.innerHTML = THEME_PRESETS.map((preset) => {
        const selected = state.presetId === preset.id;
        return `
          <button
            type="button"
            onclick="selectThemePreset('${preset.id}')"
            class="p-3 rounded-2xl border text-left transition-all flex items-center gap-2.5 ${selected ? 'border-slate-900 bg-slate-50 ring-2 ring-purple-200' : 'border-slate-200 bg-white hover:border-slate-300'}"
          >
            <span class="w-5 h-5 rounded-full shrink-0 border border-black/10" style="background:${preset.accentColor}"></span>
            <span class="text-xs font-bold text-slate-800 truncate">${escapeHtml(preset.name)}</span>
          </button>
        `;
      }).join('');
    }

    function selectThemePreset(presetId) {
      const preset = THEME_PRESETS.find((p) => p.id === presetId);
      if (!preset) return;
      state.presetId = preset.id;
      state.primaryColor = preset.primaryColor;
      state.accentColor = preset.accentColor;
      state.linkColor = preset.linkColor || '#1d4ed8';
      state.bgColor = preset.bgColor;
      state.surfaceColor = preset.surfaceColor;
      state.textPrimaryColor = preset.textPrimaryColor;
      state.textSecondaryColor = preset.textSecondaryColor;
      state.borderColor = preset.borderColor;
      state.softColor = preset.softColor;
      state.textAccent = preset.textAccent;

      applyDesignSettings();
      renderThemePresetButtons();
      saveToStorage();
    }

    function setCustomColor(key, hex) {
      state.presetId = 'custom';
      state[key] = hex;
      if (key === 'accentColor') {
        state.textAccent = hex;
        state.softColor = `${hex}1c`;
      }
      applyDesignSettings();
      renderThemePresetButtons();
      saveToStorage();
    }

    function applyDesignSettings() {
      const root = document.documentElement;
      const radiusPx = Number(state.borderRadiusPx ?? 20);
      const fontPx = Number(state.baseFontSize ?? 16);

      root.style.setProperty('--bg-page', state.bgColor || '#f5f3ff');
      root.style.setProperty('--surface-card', state.surfaceColor || '#ffffff');
      root.style.setProperty('--color-primary', state.primaryColor || '#1e1b4b');
      root.style.setProperty('--color-accent', state.accentColor || '#6d28d9');
      root.style.setProperty('--color-link', state.linkColor || '#1d4ed8');
      root.style.setProperty('--color-accent-soft', state.softColor || '#ede9fe');
      root.style.setProperty('--color-border', state.borderColor || '#ddd6fe');
      root.style.setProperty('--color-text-primary', state.textPrimaryColor || '#0f172a');
      root.style.setProperty('--color-text-secondary', state.textSecondaryColor || '#475569');
      root.style.setProperty('--color-text-accent', state.textAccent || '#5b21b6');
      root.style.setProperty('--font-active', FONT_MAP[state.fontKey] || FONT_MAP.jakarta);
      root.style.setProperty('--base-font-size', `${fontPx}px`);
      root.style.setProperty('--card-radius', `${radiusPx}px`);
      root.style.setProperty('--card-shadow', SHADOW_MAP[state.shadowKey] || SHADOW_MAP.soft);

      const pickers = [
        ['colorPrimaryPicker', state.primaryColor],
        ['colorAccentPicker', state.accentColor],
        ['colorLinkPicker', state.linkColor],
        ['colorBgPicker', state.bgColor],
        ['colorSurfacePicker', state.surfaceColor],
        ['colorTextPrimaryPicker', state.textPrimaryColor],
        ['colorTextSecondaryPicker', state.textSecondaryColor],
        ['colorBorderPicker', state.borderColor]
      ];
      pickers.forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (el && val && /^#[0-9a-fA-F]{6}$/.test(val)) el.value = val;
      });

      const fSelect = document.getElementById('fontFamilySelect');
      const sSelect = document.getElementById('shadowStyleSelect');
      const fRange = document.getElementById('baseFontSizeRange');
      const rRange = document.getElementById('borderRadiusRange');
      const fLbl = document.getElementById('baseFontSizeLabel');
      const rLbl = document.getElementById('borderRadiusLabel');

      if (fSelect) fSelect.value = state.fontKey || 'jakarta';
      if (sSelect) sSelect.value = state.shadowKey || 'soft';
      if (fRange) fRange.value = String(fontPx);
      if (rRange) rRange.value = String(radiusPx);
      if (fLbl) fLbl.textContent = `${fontPx}px`;
      if (rLbl) rLbl.textContent = `${radiusPx}px`;
    }

    /* =======================================================================
       7. CREADOR DE TARJETAS (INICIA VACÍO: 0 TARJETAS)
       ======================================================================= */
    function handleCreateCard(event) {
      event.preventDefault();
      const term = document.getElementById('newTermInput').value.trim();
      const meaning = document.getElementById('newMeaningInput').value.trim();
      const category = document.getElementById('newCategoryInput').value.trim();
      const example = document.getElementById('newExampleInput').value.trim();

      if (!term || !meaning) return;

      state.cards.push({
        id: 'ficha-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        term,
        meaning,
        category,
        example
      });

      document.getElementById('addCardForm').reset();
      syncAllInputsAndViews();
      renderEditorCardsList();
      saveToStorage();
      showBanner(`Tarjeta "${term}" agregada.`);
    }

    function editCardField(cardId, field, value) {
      const card = state.cards.find((c) => c.id === cardId);
      if (!card) return;
      card[field] = value;
      syncAllInputsAndViews();
      saveToStorage();
    }

    function moveCardItem(cardId, delta) {
      const idx = state.cards.findIndex((c) => c.id === cardId);
      if (idx === -1) return;
      const target = idx + delta;
      if (target < 0 || target >= state.cards.length) return;
      const temp = state.cards[idx];
      state.cards[idx] = state.cards[target];
      state.cards[target] = temp;
      renderEditorCardsList();
      saveToStorage();
    }

    function duplicateCardItem(cardId) {
      const idx = state.cards.findIndex((c) => c.id === cardId);
      if (idx === -1) return;
      const copy = {
        ...state.cards[idx],
        id: 'ficha-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        term: state.cards[idx].term + ' (copia)'
      };
      state.cards.splice(idx + 1, 0, copy);
      syncAllInputsAndViews();
      renderEditorCardsList();
      saveToStorage();
      showBanner('Tarjeta duplicada.');
    }

    function deleteCardItem(cardId) {
      state.cards = state.cards.filter((c) => c.id !== cardId);
      syncAllInputsAndViews();
      renderEditorCardsList();
      saveToStorage();
      showBanner('Tarjeta eliminada.');
    }

    function renderEditorCardsList() {
      const container = document.getElementById('editorCardsList');
      if (!container) return;

      if (state.cards.length === 0) {
        container.innerHTML = `
          <div class="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/70 p-8 text-center space-y-2">
            <div class="text-sm font-extrabold text-main-custom">
              Aún no has creado ninguna tarjeta (0 tarjetas)
            </div>
            <p class="text-xs text-sec-custom max-w-md mx-auto">
              Usa el formulario de arriba para escribir tu primer prefijo o sufijo latino y su significado. Cuando agregues al menos 2 tarjetas podrás jugar al Memorama.
            </p>
          </div>
        `;
        return;
      }

      container.innerHTML = state.cards
        .map((card, idx) => `
          <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white transition-colors space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-extrabold text-sec-custom">Ficha #${idx + 1}</span>
              <div class="flex items-center gap-1.5">
                <button
                  type="button"
                  onclick="moveCardItem('${card.id}', -1)"
                  title="Subir"
                  class="px-2 py-1 rounded-lg text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                >↑</button>
                <button
                  type="button"
                  onclick="moveCardItem('${card.id}', 1)"
                  title="Bajar"
                  class="px-2 py-1 rounded-lg text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                >↓</button>
                <button
                  type="button"
                  onclick="duplicateCardItem('${card.id}')"
                  class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                >Duplicar</button>
                <button
                  type="button"
                  onclick="deleteCardItem('${card.id}')"
                  class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100"
                >Eliminar</button>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              <div>
                <label class="block text-[10px] font-bold uppercase text-sec-custom mb-0.5">Prefijo / Sufijo</label>
                <input
                  type="text"
                  value="${escapeAttr(card.term)}"
                  oninput="editCardField('${card.id}', 'term', this.value)"
                  class="w-full px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-bold text-main-custom ring-custom"
                />
              </div>
              <div>
                <label class="block text-[10px] font-bold uppercase text-sec-custom mb-0.5">Significado</label>
                <input
                  type="text"
                  value="${escapeAttr(card.meaning)}"
                  oninput="editCardField('${card.id}', 'meaning', this.value)"
                  class="w-full px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-main-custom ring-custom"
                />
              </div>
              <div>
                <label class="block text-[10px] font-bold uppercase text-sec-custom mb-0.5">Categoría</label>
                <input
                  type="text"
                  value="${escapeAttr(card.category || '')}"
                  oninput="editCardField('${card.id}', 'category', this.value)"
                  class="w-full px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-main-custom ring-custom"
                />
              </div>
              <div>
                <label class="block text-[10px] font-bold uppercase text-sec-custom mb-0.5">Ejemplo / Nota</label>
                <input
                  type="text"
                  value="${escapeAttr(card.example || '')}"
                  oninput="editCardField('${card.id}', 'example', this.value)"
                  class="w-full px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-main-custom ring-custom"
                />
              </div>
            </div>
          </div>
        `)
        .join('');
    }

    function renderMainPreviewCards() {
      const container = document.getElementById('mainCardsPreviewGrid');
      if (!container) return;

      if (state.cards.length === 0) {
        container.innerHTML = `
          <div class="rounded-2xl border border-dashed border-slate-200 p-6 text-center space-y-2">
            <p class="text-sm font-bold text-main-custom">No hay tarjetas todavía.</p>
            <p class="text-xs text-sec-custom">Ve al <strong>Modo Editor</strong> para empezar a añadir tus prefijos y sufijos.</p>
          </div>
        `;
        return;
      }

      container.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${state.cards.map((c) => `
            <div class="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-1">
              <div class="flex items-center justify-between gap-2">
                <span class="font-extrabold text-sm text-main-custom">${escapeHtml(c.term)}</span>
                ${c.category ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full badge-soft">${escapeHtml(c.category)}</span>` : ''}
              </div>
              <div class="text-xs font-semibold text-main-custom">${escapeHtml(c.meaning)}</div>
              ${c.example ? `<div class="text-[11px] text-sec-custom italic">Ejemplo: ${escapeHtml(c.example)}</div>` : ''}
            </div>
          `).join('')}
        </div>
      `;
    }

    /* =======================================================================
       8. MÚSICA SINCRONIZADA (PÁGINA PRINCIPAL + MEMORAMA + WEB AUDIO)
       ======================================================================= */
    function mountMusicPlayers() {
      const tpl = document.getElementById('musicPlayerTemplate');
      ['main', 'play'].forEach((slot) => {
        const host = document.getElementById(`musicPlayerHost-${slot}`);
        if (host && tpl) {
          host.innerHTML = '';
          host.appendChild(tpl.content.cloneNode(true));
        }
      });
      syncMusicUI();
    }

    function syncMusicUI() {
      syncMuteUI();
      const volPct = Math.round(Number(state.audio.volume ?? 0.65) * 100);
      const isPlaying = Boolean(state.audio.isPlaying);
      const loopOn = Boolean(state.audio.loop);

      const statusPill = document.getElementById('musicStatusPill');
      if (statusPill) {
        statusPill.textContent = isPlaying ? 'Reproduciendo' : 'Pausada';
        statusPill.className = isPlaying
          ? 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 shrink-0'
          : 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 shrink-0';
      }

      const audioStat = document.getElementById('statAudioSource');
      if (audioStat) {
        audioStat.textContent = isPlaying ? (state.audio.trackTitle || state.audio.trackName) : 'Pausada';
      }

      document.querySelectorAll('[data-role="track-title-input"]').forEach((inp) => {
        if (document.activeElement !== inp) {
          inp.value = state.audio.trackTitle || '';
        }
      });
      document.querySelectorAll('[data-role="volume-slider"]').forEach((slider) => {
        slider.value = String(volPct);
      });
      document.querySelectorAll('[data-label="volume-pct"]').forEach((lbl) => {
        lbl.textContent = `${volPct}%`;
      });
      document.querySelectorAll('[data-label="play-state"]').forEach((lbl) => {
        lbl.textContent = isPlaying ? '❚❚ Pausar' : '▶ Reproducir';
      });
      document.querySelectorAll('[data-label="loop-state"]').forEach((lbl) => {
        lbl.textContent = loopOn ? 'Activado' : 'Desactivado';
      });
      document.querySelectorAll('[data-label="track-name"]').forEach((lbl) => {
        lbl.textContent = state.audio.trackName || 'Sin pista cargada';
      });
      document.querySelectorAll('[data-role="audio-url-input"]').forEach((inp) => {
        if (document.activeElement !== inp && state.audio.customUrl) {
          inp.value = state.audio.customUrl;
        }
      });
    }

    function updateTrackTitle(val) {
      state.audio.trackTitle = val;
      document.querySelectorAll('[data-role="track-title-input"]').forEach((inp) => {
        if (document.activeElement !== inp) inp.value = val;
      });
      const audioStat = document.getElementById('statAudioSource');
      if (audioStat && state.audio.isPlaying) {
        audioStat.textContent = val || state.audio.trackName;
      }
      saveToStorage();
    }

    function toggleMusicPlayback() {
      if (state.audio.isPlaying) {
        pauseAllAudio();
        syncMusicUI();
        return;
      }

      if (state.audio.mode === 'file' || state.audio.mode === 'url') {
        if (!htmlAudio.src && state.audio.customUrl) {
          htmlAudio.src = state.audio.customUrl;
        }
        if (htmlAudio.src) {
          htmlAudio.play()
            .then(() => {
              state.audio.isPlaying = true;
              syncMusicUI();
            })
            .catch(() => {
              showBanner('No se pudo reproducir el audio. Revisa el archivo o enlace.', true);
            });
          return;
        }
      }

      useAmbientSynthTrack(true);
    }

    function pauseAllAudio() {
      state.audio.isPlaying = false;
      htmlAudio.pause();
      stopAmbientSynth();
    }

    function useAmbientSynthTrack(forceStart = false) {
      pauseAllAudio();
      state.audio.mode = 'ambient';
      state.audio.trackName = 'Ambiente suave (Web Audio)';
      if (!state.audio.trackTitle) state.audio.trackTitle = 'Melodía ambiental de estudio';
      if (forceStart || !state.audio.isPlaying) {
        startAmbientSynth();
        state.audio.isPlaying = true;
      }
      syncMusicUI();
      saveToStorage();
    }

    function startAmbientSynth() {
      stopAmbientSynth();
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        ambientCtx = new AudioContextClass();
        ambientGain = ambientCtx.createGain();
        ambientGain.gain.value = (state.audio.muted ? 0 : Math.max(0.01, Number(state.audio.volume ?? 0.65) * 0.08));
        ambientGain.connect(ambientCtx.destination);
        if (ambientCtx.state === 'suspended') { ambientCtx.resume().catch(() => {}); }

        const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25];
        let step = 0;

        const playSoftTone = () => {
          if (!ambientCtx || !ambientGain || !state.audio.isPlaying) return;
          const osc = ambientCtx.createOscillator();
          const noteGain = ambientCtx.createGain();
          osc.type = 'sine';
          osc.frequency.value = notes[step % notes.length];
          step += 1;

          const now = ambientCtx.currentTime;
          noteGain.gain.setValueAtTime(0.001, now);
          noteGain.gain.exponentialRampToValueAtTime(0.45, now + 0.35);
          noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 2.1);

          osc.connect(noteGain);
          noteGain.connect(ambientGain);
          osc.start(now);
          osc.stop(now + 2.2);
        };

        playSoftTone();
        ambientInterval = setInterval(playSoftTone, 1750);
      } catch (e) {
        console.warn('Web Audio no disponible:', e);
      }
    }

    function stopAmbientSynth() {
      if (ambientInterval) {
        clearInterval(ambientInterval);
        ambientInterval = null;
      }
      if (ambientCtx) {
        ambientCtx.close().catch(() => {});
        ambientCtx = null;
        ambientGain = null;
      }
    }

    function changeMusicVolume(val) {
      const pct = Math.min(100, Math.max(0, Number(val)));
      state.audio.volume = pct / 100;
      htmlAudio.volume = state.audio.volume;
      if (ambientGain && ambientCtx) {
        ambientGain.gain.setTargetAtTime(Math.max(0.005, state.audio.volume * 0.08), ambientCtx.currentTime, 0.05);
      }
      syncMusicUI();
      saveToStorage();
    }

    function toggleMusicLoop() {
      state.audio.loop = !state.audio.loop;
      htmlAudio.loop = state.audio.loop;
      syncMusicUI();
      saveToStorage();
    }

    function handleLocalAudioUpload(event) {
      const file = event.target.files?.[0];
      if (!file) return;

      pauseAllAudio();
      if (localObjectUrl) {
        URL.revokeObjectURL(localObjectUrl);
      }
      localObjectUrl = URL.createObjectURL(file);
      htmlAudio.src = localObjectUrl;
      htmlAudio.loop = Boolean(state.audio.loop);
      htmlAudio.volume = Number(state.audio.volume ?? 0.65);

      state.audio.mode = 'file';
      state.audio.trackName = file.name;
      state.audio.trackTitle = file.name.replace(/\.[^/.]+$/, '');
      state.audio.customUrl = '';

      htmlAudio.play()
        .then(() => {
          state.audio.isPlaying = true;
          syncMusicUI();
          showBanner(`Reproduciendo "${file.name}".`);
        })
        .catch(() => {
          syncMusicUI();
          showBanner(`Audio "${file.name}" cargado. Pulsa Reproducir.`);
        });

      event.target.value = '';
    }

    function applyAudioUrlFromNearestInput(btnEl) {
      const wrapper = btnEl.closest('div');
      const input = wrapper?.querySelector('[data-role="audio-url-input"]');
      if (input) setCustomAudioUrl(input.value);
    }

    function setCustomAudioUrl(url) {
      const clean = (url || '').trim();
      state.audio.customUrl = clean;
      if (!clean) {
        saveToStorage();
        return;
      }
      pauseAllAudio();
      htmlAudio.src = clean;
      htmlAudio.loop = Boolean(state.audio.loop);
      htmlAudio.volume = Number(state.audio.volume ?? 0.65);
      state.audio.mode = 'url';
      const baseName = clean.split('/').pop() || 'Audio externo';
      state.audio.trackName = baseName;
      state.audio.trackTitle = baseName.replace(/\.[^/.]+$/, '');

      htmlAudio.play()
        .then(() => {
          state.audio.isPlaying = true;
          syncMusicUI();
          showBanner('Reproduciendo enlace de audio.');
        })
        .catch(() => {
          syncMusicUI();
          showBanner('Enlace guardado. Pulsa Reproducir si el navegador lo bloquea.');
        });
      saveToStorage();
    }

    function playGameEffect(type) {
      if (!memo.soundEnabled) return;
      try {
        const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtxClass) return;
        const ctx = new AudioCtxClass();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type === 'match' ? 'triangle' : 'sawtooth';
        const now = ctx.currentTime;
        if (type === 'match') {
          osc.frequency.setValueAtTime(523.25, now);
          osc.frequency.setValueAtTime(659.25, now + 0.08);
        } else {
          osc.frequency.setValueAtTime(220, now);
          osc.frequency.setValueAtTime(170, now + 0.1);
        }
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.23);
        setTimeout(() => ctx.close().catch(() => {}), 300);
      } catch (e) {}
    }

    /* =======================================================================
       9. ACTIVIDAD INTERACTIVA: MEMORAMA, FLASHCARDS Y QUIZ
       ======================================================================= */
    function setStudyMode(modeName) {
      activeStudyMode = modeName;
      ['memorama', 'flashcards', 'quiz'].forEach((m) => {
        const btn = document.getElementById(`modeTab-${m}`);
        if (!btn) return;
        btn.className = m === modeName
          ? 'px-3.5 py-2 rounded-lg text-xs font-bold btn-accent transition-all'
          : 'px-3.5 py-2 rounded-lg text-xs font-bold text-slate-700 hover:bg-white transition-all';
      });
      renderStudyModeStage();
    }

    function renderStudyModeStage() {
      const stage = document.getElementById('studyModeStage');
      if (!stage) return;

      if (state.cards.length === 0) {
        stage.innerHTML = `
          <div class="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-8 text-center space-y-3">
            <h3 class="text-base font-extrabold text-main-custom">Todavía no has creado tarjetas</h3>
            <p class="text-xs sm:text-sm text-sec-custom max-w-md mx-auto">
              Como la página inicia vacía para que tú armes tu material, agrega tus tarjetas de prefijos y sufijos latinos en el Modo Editor para activar el Memorama, las Flashcards y el Quiz.
            </p>
            <button
              type="button"
              onclick="switchSection('editor')"
              class="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold btn-accent transition-all"
            >
              + Crear mis primeras tarjetas
            </button>
          </div>
        `;
        return;
      }

      if (activeStudyMode === 'memorama') {
        if (memo.deck.length === 0) startMemoramaGame();
        else renderMemoramaBoard();
      } else if (activeStudyMode === 'flashcards') {
        renderFlashcardsStage();
      } else if (activeStudyMode === 'quiz') {
        if (study.quizOrder.length === 0) initQuizRound();
        else renderQuizStage();
      }
    }

    /* --- MEMORAMA --- */
    function startMemoramaGame() {
      clearInterval(memo.timerId);
      const selectedCards = shuffleArray(state.cards).slice(0, Math.min(8, state.cards.length));
      const tiles = [];

      selectedCards.forEach((c) => {
        tiles.push({ uid: c.id + '-term', pairId: c.id, kind: 'Término', text: c.term });
        tiles.push({ uid: c.id + '-meaning', pairId: c.id, kind: 'Significado', text: c.meaning });
      });

      memo.deck = shuffleArray(tiles);
      memo.flippedIndices = [];
      memo.matchedPairIds = [];
      memo.moves = 0;
      memo.seconds = 0;
      memo.locked = false;

      memo.timerId = setInterval(() => {
        if (activeSection === 'play' && activeStudyMode === 'memorama' && memo.matchedPairIds.length < selectedCards.length) {
          memo.seconds += 1;
          const tEl = document.getElementById('memoTimerDisplay');
          if (tEl) tEl.textContent = formatSeconds(memo.seconds);
        }
      }, 1000);

      renderMemoramaBoard();
    }

    function flipMemoramaTile(index) {
      if (memo.locked) return;
      if (memo.flippedIndices.includes(index)) return;
      const tile = memo.deck[index];
      if (!tile || memo.matchedPairIds.includes(tile.pairId)) return;

      memo.flippedIndices.push(index);
      renderMemoramaBoard();

      if (memo.flippedIndices.length === 2) {
        memo.moves += 1;
        memo.locked = true;
        const [i1, i2] = memo.flippedIndices;
        const t1 = memo.deck[i1];
        const t2 = memo.deck[i2];

        const isMatch = t1.pairId === t2.pairId && t1.kind !== t2.kind;

        setTimeout(() => {
          if (isMatch) {
            memo.matchedPairIds.push(t1.pairId);
            playGameEffect('match');
          } else {
            playGameEffect('miss');
          }
          memo.flippedIndices = [];
          memo.locked = false;
          renderMemoramaBoard();
        }, 700);
      }
    }

    function toggleMemoSound() {
      memo.soundEnabled = !memo.soundEnabled;
      renderMemoramaBoard();
    }

    function renderMemoramaBoard() {
      const stage = document.getElementById('studyModeStage');
      if (!stage) return;

      const totalPairs = memo.deck.length / 2;
      const won = totalPairs > 0 && memo.matchedPairIds.length === totalPairs;

      stage.innerHTML = `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3">
            <div class="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-bold text-main-custom">
              <span>Parejas: <strong id="memoPairsDisplay">${memo.matchedPairIds.length} / ${totalPairs}</strong></span>
              <span>Movimientos: <strong id="memoMovesDisplay">${memo.moves}</strong></span>
              <span>Tiempo: <strong id="memoTimerDisplay" class="font-mono">${formatSeconds(memo.seconds)}</strong></span>
            </div>
            <div class="flex items-center gap-2">
              <button
                type="button"
                onclick="toggleMemoSound()"
                class="px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
              >
                Efectos: ${memo.soundEnabled ? 'ON' : 'OFF'}
              </button>
              <button
                type="button"
                onclick="startMemoramaGame()"
                class="px-3.5 py-1.5 rounded-xl text-xs font-bold btn-primary-dark"
              >
                Reiniciar tablero
              </button>
            </div>
          </div>

          ${won ? `
            <div class="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-center space-y-2 animate-pop">
              <div class="text-lg font-extrabold text-emerald-950">¡Memorama completado!</div>
              <p class="text-xs sm:text-sm text-emerald-800">
                Terminaste en <strong>${memo.moves} movimientos</strong> y <strong>${formatSeconds(memo.seconds)}</strong>.
              </p>
              <button type="button" onclick="startMemoramaGame()" class="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700">
                Jugar otra partida
              </button>
            </div>
          ` : ''}

          ${totalPairs === 0 ? `
            <p class="text-xs text-sec-custom text-center py-4">Agrega tarjetas en el Modo Editor para jugar.</p>
          ` : `
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              ${memo.deck.map((tile, idx) => {
                const isRevealed = memo.flippedIndices.includes(idx) || memo.matchedPairIds.includes(tile.pairId);
                const isMatched = memo.matchedPairIds.includes(tile.pairId);
                return `
                  <div class="perspective-1000 h-32">
                    <button
                      type="button"
                      onclick="flipMemoramaTile(${idx})"
                      class="w-full h-full relative preserve-3d ${isRevealed ? 'rotate-y-180' : ''} focus:outline-none"
                    >
                      <div class="backface-hidden absolute inset-0 rounded-2xl border-2 border-slate-200 bg-white hover:border-purple-400 flex flex-col items-center justify-center p-2 shadow-2xs">
                        <span class="w-8 h-8 rounded-full badge-soft font-extrabold text-sm flex items-center justify-center mb-1">?</span>
                        <span class="text-[11px] font-bold text-sec-custom">Voltear</span>
                      </div>

                      <div class="backface-hidden rotate-y-180 absolute inset-0 rounded-2xl border-2 ${isMatched ? 'border-emerald-400 bg-emerald-50' : 'border-purple-300 bg-white'} flex flex-col items-center justify-center p-2.5 text-center shadow-2xs">
                        <span class="text-[10px] font-extrabold uppercase tracking-wider ${isMatched ? 'text-emerald-700' : 'text-purple-700'} mb-1">
                          ${escapeHtml(tile.kind)}
                        </span>
                        <span class="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug line-clamp-3">
                          ${escapeHtml(tile.text)}
                        </span>
                      </div>
                    </button>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </div>
      `;
    }

    /* --- FLASHCARDS --- */
    function renderFlashcardsStage() {
      const stage = document.getElementById('studyModeStage');
      if (!stage) return;
      if (study.fcIndex >= state.cards.length) study.fcIndex = 0;
      const card = state.cards[study.fcIndex];

      stage.innerHTML = `
        <div class="space-y-4">
          <div class="flex items-center justify-between text-xs font-bold text-sec-custom">
            <span>Tarjeta ${study.fcIndex + 1} de ${state.cards.length}</span>
            ${card.category ? `<span class="px-2.5 py-0.5 rounded-full badge-soft">${escapeHtml(card.category)}</span>` : ''}
          </div>

          <div class="perspective-1000 max-w-xl mx-auto">
            <div
              onclick="study.fcFlipped = !study.fcFlipped; renderFlashcardsStage();"
              role="button"
              tabindex="0"
              class="relative w-full min-h-[220px] cursor-pointer preserve-3d ${study.fcFlipped ? 'rotate-y-180' : ''}"
            >
              <div class="backface-hidden absolute inset-0 rounded-3xl border-2 border-slate-200 bg-white p-6 flex flex-col items-center justify-center text-center space-y-2 shadow-2xs">
                <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Prefijo / Sufijo</span>
                <div class="text-2xl sm:text-3xl font-extrabold text-slate-900">${escapeHtml(card.term)}</div>
                <span class="text-xs font-semibold text-purple-700 pt-2">Clic para girar ↻</span>
              </div>

              <div class="backface-hidden rotate-y-180 absolute inset-0 rounded-3xl border-2 border-purple-200 bg-purple-50/60 p-6 flex flex-col items-center justify-center text-center space-y-2 shadow-2xs">
                <span class="text-[11px] font-bold uppercase tracking-wider text-purple-800">Significado</span>
                <div class="text-xl sm:text-2xl font-extrabold text-slate-900">${escapeHtml(card.meaning)}</div>
                ${card.example ? `<div class="text-xs text-slate-600 bg-white px-3 py-1 rounded-xl border border-purple-100">Ejemplo: <strong>${escapeHtml(card.example)}</strong></div>` : ''}
              </div>
            </div>
          </div>

          <div class="flex items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onclick="study.fcIndex = (study.fcIndex - 1 + state.cards.length) % state.cards.length; study.fcFlipped = false; renderFlashcardsStage();"
              class="px-4 py-2 rounded-xl text-xs font-bold bg-white border border-slate-300 text-slate-700 hover:bg-slate-50"
            >
              ← Anterior
            </button>
            <button
              type="button"
              onclick="study.fcIndex = (study.fcIndex + 1) % state.cards.length; study.fcFlipped = false; renderFlashcardsStage();"
              class="px-4 py-2 rounded-xl text-xs font-bold btn-accent"
            >
              Siguiente →
            </button>
          </div>
        </div>
      `;
    }

    /* --- QUIZ RÁPIDO --- */
    function initQuizRound() {
      study.quizOrder = shuffleArray(state.cards);
      study.quizIndex = 0;
      study.quizAnswered = false;
      study.quizChosenIndex = null;
      study.quizCorrectCount = 0;
      buildQuizOptions();
      renderQuizStage();
    }

    function buildQuizOptions() {
      const current = study.quizOrder[study.quizIndex];
      if (!current) return;
      const others = shuffleArray(state.cards.filter((c) => c.id !== current.id)).slice(0, 3);
      study.quizOptions = shuffleArray([current, ...others]);
    }

    function pickQuizAnswer(optIdx) {
      if (study.quizAnswered) return;
      const current = study.quizOrder[study.quizIndex];
      const chosen = study.quizOptions[optIdx];
      study.quizAnswered = true;
      study.quizChosenIndex = optIdx;
      if (chosen && chosen.id === current.id) {
        study.quizCorrectCount += 1;
      }
      renderQuizStage();
    }

    function advanceQuizQuestion() {
      if (study.quizIndex + 1 < study.quizOrder.length) {
        study.quizIndex += 1;
        study.quizAnswered = false;
        study.quizChosenIndex = null;
        buildQuizOptions();
        renderQuizStage();
      } else {
        const stage = document.getElementById('studyModeStage');
        stage.innerHTML = `
          <div class="rounded-2xl bg-slate-50 border border-slate-200 p-6 text-center space-y-3 animate-pop">
            <h3 class="text-xl font-extrabold text-main-custom">¡Quiz terminado!</h3>
            <p class="text-sm text-sec-custom">
              Acertaste <strong>${study.quizCorrectCount}</strong> de <strong>${study.quizOrder.length}</strong> tarjetas.
            </p>
            <button type="button" onclick="initQuizRound()" class="px-5 py-2.5 rounded-xl text-xs font-bold btn-accent">
              Repetir Quiz
            </button>
          </div>
        `;
      }
    }

    function renderQuizStage() {
      const stage = document.getElementById('studyModeStage');
      if (!stage) return;
      const current = study.quizOrder[study.quizIndex];
      if (!current) return;

      stage.innerHTML = `
        <div class="space-y-4 max-w-2xl mx-auto">
          <div class="flex items-center justify-between text-xs font-bold text-sec-custom">
            <span>Pregunta ${study.quizIndex + 1} de ${study.quizOrder.length}</span>
            <span>Aciertos: <strong class="text-emerald-700">${study.quizCorrectCount}</strong></span>
          </div>

          <div class="rounded-2xl bg-slate-50 border border-slate-200 p-5 text-center space-y-1">
            <span class="text-[11px] font-bold uppercase tracking-wider text-sec-custom">¿Cuál es el significado de...?</span>
            <div class="text-2xl sm:text-3xl font-extrabold text-slate-900">${escapeHtml(current.term)}</div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${study.quizOptions.map((opt, idx) => {
              let cls = 'p-3.5 rounded-xl border text-left text-xs sm:text-sm font-semibold transition-all ';
              if (!study.quizAnswered) {
                cls += 'bg-white border-slate-200 hover:border-purple-500 text-slate-800';
              } else if (opt.id === current.id) {
                cls += 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
              } else if (idx === study.quizChosenIndex) {
                cls += 'bg-rose-50 border-rose-500 text-rose-950';
              } else {
                cls += 'bg-slate-50 border-slate-200 text-slate-400';
              }
              return `
                <button type="button" ${study.quizAnswered ? 'disabled' : `onclick="pickQuizAnswer(${idx})"`} class="${cls}">
                  ${escapeHtml(opt.meaning)}
                </button>
              `;
            }).join('')}
          </div>

          ${study.quizAnswered ? `
            <div class="flex justify-end pt-1">
              <button type="button" onclick="advanceQuizQuestion()" class="px-4 py-2 rounded-xl text-xs font-bold btn-accent">
                ${study.quizIndex + 1 < study.quizOrder.length ? 'Siguiente →' : 'Ver resultado →'}
              </button>
            </div>
          ` : ''}
        </div>
      `;
    }

    /* =======================================================================
       10. EXPORTACIÓN DE ARCHIVO HTML LIMPIO (CON ENLACE VISIBLE Y CLARO)
       ======================================================================= */
    async function downloadStandaloneHTML() {
      const clone = document.documentElement.cloneNode(true);
      clone.querySelector('#statusBanner')?.classList.add('hidden');
      clone.querySelectorAll('script[data-preloaded-state]').forEach((s) => s.remove());

      const linkVal = (state.linkUrl || 'https://ey-liam.github.io/Prefijos-y-Sufijos-por-Hector-Jarumy-G.805/').trim();
      const safeHref = /^https?:\/\//i.test(linkVal) || linkVal.startsWith('/') ? linkVal : `https://${linkVal}`;
      const effectiveLinkColor = state.linkColor || '#1d4ed8';

      // Asegurar que en el HTML descargado el enlace tenga texto visible, subrayado y color claro (nunca en negro)
      const cloneTopAnchor = clone.querySelector('#topLinkAnchor');
      const cloneTopVisible = clone.querySelector('#topLinkVisibleText');
      const cloneTopInput = clone.querySelector('#topLinkInput');
      const cloneFooterAnchor = clone.querySelector('#footerLinkAnchor');

      if (cloneTopAnchor) {
        cloneTopAnchor.setAttribute('href', safeHref);
        cloneTopAnchor.style.color = effectiveLinkColor;
        cloneTopAnchor.style.textDecoration = 'underline';
      }
      if (cloneTopVisible) {
        cloneTopVisible.textContent = linkVal;
        cloneTopVisible.style.color = effectiveLinkColor;
      }
      if (cloneTopInput) {
        cloneTopInput.setAttribute('value', linkVal);
        cloneTopInput.style.color = effectiveLinkColor;
      }
      if (cloneFooterAnchor) {
        cloneFooterAnchor.textContent = linkVal;
        cloneFooterAnchor.setAttribute('href', safeHref);
        cloneFooterAnchor.style.color = effectiveLinkColor;
        cloneFooterAnchor.style.textDecoration = 'underline';
      }

      // Asegurar saludo exacto sin nada debajo dentro de su tarjeta
      const cloneWelcome = clone.querySelector('#mainWelcomeHeading');
      if (cloneWelcome) {
        cloneWelcome.textContent = state.texts.welcomeHeading || 'Holaa ¿Esta list@ para practicar?';
      }

      const exportPayload = {
        ...state,
        linkUrl: linkVal,
        linkColor: effectiveLinkColor,
        texts: {
          ...state.texts,
          freeEditLabel: 'Edición Libre en Página: OFF'
        },
        audio: {
          ...state.audio,
          mode: state.audio.mode === 'file' ? 'ambient' : state.audio.mode,
          trackName: state.audio.mode === 'file' ? 'Ambiente suave (Web Audio)' : state.audio.trackName,
          isPlaying: false
        }
      };

      const scriptTag = document.createElement('script');
      scriptTag.setAttribute('data-preloaded-state', 'true');
      scriptTag.textContent = `window.__PRELOADED_CUSTOM_STATE__ = ${JSON.stringify(exportPayload).replace(/</g, '\\u003c')};`;
      clone.querySelector('head').appendChild(scriptTag);

      // Incrustar CSS/JS externos para que el HTML descargado sea autónomo
      try { await inlineExternalAssets(clone); } catch (_) {}

      const fileSlug = getSlugFromLink();
      const htmlStr = '<!DOCTYPE html>\n' + clone.outerHTML;
      const blob = new Blob([htmlStr], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'inter.html';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showBanner('Archivo "inter.html" descargado con el enlace visible y todos tus cambios.');
    }

    /* =======================================================================
       11. UTILIDADES
       ======================================================================= */
    function shuffleArray(arr) {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    function formatSeconds(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function escapeAttr(str) {
      return escapeHtml(str);
    }

    window.addEventListener('DOMContentLoaded', init);

/* Incrusta <link rel="stylesheet"> y <script src> externos como inline en un clon,
   para producir un HTML standalone. Si fetch falla, deja la URL absoluta. */
async function inlineExternalAssets(clone) {
  const base = document.baseURI;
  const abs = (u) => { try { return new URL(u, base).href; } catch (_) { return u; } };

  const links = Array.from(clone.querySelectorAll('link[rel="stylesheet"]'));
  for (const link of links) {
    const href = link.getAttribute('href');
    if (!href) { link.remove(); continue; }
    try {
      const res = await fetch(abs(href));
      if (!res.ok) throw new Error('css ' + res.status);
      const cssText = await res.text();
      const styleEl = document.createElement('style');
      styleEl.textContent = cssText;
      link.replaceWith(styleEl);
    } catch (_) { link.setAttribute('href', abs(href)); }
  }

  const scripts = Array.from(clone.querySelectorAll('script[src]'));
  for (const s of scripts) {
    const src = s.getAttribute('src');
    if (!src) continue;
    try {
      const res = await fetch(abs(src));
      if (!res.ok) throw new Error('js ' + res.status);
      const jsText = await res.text();
      const inl = document.createElement('script');
      for (const attr of s.attributes) { if (attr.name !== 'src' && attr.name !== 'defer' && attr.name !== 'async') inl.setAttribute(attr.name, attr.value); }
      inl.textContent = jsText;
      s.replaceWith(inl);
    } catch (_) { s.setAttribute('src', abs(src)); }
  }
}

    /* =======================================================================
       DESCARGAR RESULTADOS (CSV) — sin exportar HTML
       ======================================================================= */
    function downloadResults() {
      const cards = Array.isArray(state.cards) ? state.cards : [];
      const esc = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"';
      const rows = [['Término', 'Significado', 'Categoría', 'Ejemplo']];
      cards.forEach((c) => rows.push([c.term, c.meaning, c.category, c.example]));

      const meta = [
        [], ['RESUMEN DE RESULTADOS'],
        ['Tarjetas', String(cards.length)],
        ['Parejas memorama', String((memo.matchedPairIds || []).length) + ' / ' + String(Math.floor((memo.deck || []).length / 2))],
        ['Movimientos memorama', String(memo.moves || 0)],
        ['Tiempo memorama', formatSeconds(memo.seconds || 0)],
        ['Quiz aciertos', String(study.quizCorrectCount || 0) + ' / ' + String((study.quizOrder || []).length)],
        ['Creador(es)', String(state.texts.creatorsName || '')],
        ['Grupo', String(state.texts.groupName || '')],
        ['Sitio', 'https://ey-liam.github.io/Prefijos-y-Sufijos-por-Hector-Jarumy-G.805/']
      ];

      const csv = rows.map((r) => r.map(esc).join(',')).join('\r\n') +
        '\r\n' + meta.map((r) => r.map(esc).join(',')).join('\r\n');

      const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'resultados-prefijos-sufijos.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showBanner('Resultados descargados en "resultados-prefijos-sufijos.csv".');
    }

    /* =======================================================================
       MUTE GLOBAL DE MÚSICA
       ======================================================================= */
    function toggleMute() {
      state.audio.muted = !state.audio.muted;
      try { htmlAudio.muted = Boolean(state.audio.muted); } catch (e) {}
      if (ambientCtx && ambientGain) {
        const target = state.audio.muted ? 0 : Math.max(0.005, Number(state.audio.volume ?? 0.65) * 0.08);
        try { ambientGain.gain.setTargetAtTime(target, ambientCtx.currentTime, 0.03); } catch (e) {}
      }
      syncMuteUI();
      syncMusicUI();
      saveToStorage();
    }

    function syncMuteUI() {
      const btn = document.getElementById('muteToggle');
      if (!btn) return;
      const muted = Boolean(state.audio.muted);
      btn.setAttribute('aria-pressed', muted ? 'true' : 'false');
      btn.title = muted ? 'Activar sonido' : 'Silenciar música';
      btn.setAttribute('aria-label', muted ? 'Sonido off' : 'Sonido on');
      btn.classList.toggle('is-muted', muted);
      const icon = btn.querySelector('[data-mute-icon]');
      if (icon) icon.textContent = muted ? '🔇' : '🔊';
      const label = btn.querySelector('[data-mute-label]');
      if (label) label.textContent = muted ? 'Sonido off' : 'Sonido on';
    }

    /* =======================================================================
       MÚSICA AMBIENTE POR DEFECTO (respeta políticas de autoplay)
       ======================================================================= */
    function applyAmbientDefault() {
      try {
        if (state.audio.mode !== 'ambient') state.audio.mode = 'ambient';
        if (state.audio.muted) { syncMuteUI(); return; }
        state.audio.isPlaying = true;
        // Intento inmediato (puede requerir gesto del usuario)
        try { useAmbientSynthTrack(true); } catch (e) {}
        syncMuteUI();

        const kick = () => {
          if (state.audio.mode === 'ambient' && state.audio.isPlaying && !state.audio.muted) {
            try { useAmbientSynthTrack(true); } catch (e) {}
          }
          cleanup();
        };
        const cleanup = () => {
          ['pointerdown', 'keydown', 'touchstart', 'click'].forEach((ev) => document.removeEventListener(ev, kick));
        };
        ['pointerdown', 'keydown', 'touchstart', 'click'].forEach((ev) => document.addEventListener(ev, kick, { once: true, passive: true }));
      } catch (e) { /* estabilidad */ }
    }

    /* Mantener compatibilidad: silenciar si se pausa */
    window.toggleMute = toggleMute;
    window.downloadResults = downloadResults;

/* migrar enlace antiguo */
(function(){ try { if (window && document) {} } catch(e){} })();

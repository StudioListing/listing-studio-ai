/* ==========================================================================
   Listing Studio AI — Interactive Atelier Website Script
   ========================================================================== */

(function () {
  "use strict";

  const I18N = {
    en: {
      brand_sub: "Atelier Edition",
      nav_about: "About",
      nav_how: "How It Works",
      nav_showcase: "Studio",
      nav_faq: "FAQ",
      nav_download: "Download",
      nav_cta: "Download .exe",
      hero_kicker: "◆ Atelier Edition • Windows 10 / 11",
      hero_title_1: "Bedroom Photos, Elevated to",
      hero_title_2: "Luxury Storefronts.",
      hero_desc:
        "Studio-grade AI cutouts, true-color linear lighting correction, and tailored Vinted, Bazoš, and eBay listing copy — running locally on your Windows desktop with zero subscriptions.",
      hero_btn_dl: "↓ Download for Windows",
      hero_btn_how: "See How It Works",
      trust_1: "Local Cutout AI (bria-rmbg)",
      trust_2: "6 Languages incl. Slovenčina",
      trust_3: "Zero Cloud Photo Uploads",
      win_ready: "Cutout AI Ready",
      badge_before: "ORIGINAL",
      badge_after: "STUDIO READY",
      ctrl_backdrop: "Backdrop:",
      bg_studio: "Studio",
      bg_white: "White",
      bg_black: "Black",
      bg_gold: "Gold",
      ctrl_wipe: "Wipe",
      about_kicker: "◆ About Listing Studio AI",
      about_title: "Crafted for Resellers Who Care About Presentation.",
      about_sub:
        "Clean photography and trustworthy copy sell items faster. Listing Studio AI combines studio image science with your choice of vision AI in one obsidian desktop workbench.",
      feat_1_title: "Precision AI Cutouts",
      feat_1_desc:
        "Powered by bria-rmbg and BiRefNet with connected-component cleanup, pinhole filling, fringe trimming, and boundary color decontamination.",
      feat_2_title: "True-Color Studio Lighting",
      feat_2_desc:
        "Scene-aware linear-light white balance removes yellow indoor casts while CIELAB fabric masking protects logos, sage, pastel, and black tones.",
      feat_3_title: "Luxury Backdrops & Shadows",
      feat_3_desc:
        "Place garments onto Studio Light (#F2F3F5), Pure White, Obsidian, Gray, Checkerboard, or custom HEX palettes with ambient drop shadows.",
      feat_4_title: "AI Listing Copywriter",
      feat_4_desc:
        "Connect NVIDIA, Gemini, OpenAI, Groq, or DeepSeek to inspect your photos and draft structured titles, condition notes, and tags for Vinted, Bazoš, and eBay.",
      feat_5_title: "6-Language Atelier UI",
      feat_5_desc:
        "Starts with an animated language launcher and switches live across Slovenčina, English, Čeština, Deutsch, Polski, and Español.",
      feat_6_title: "Local-First Privacy",
      feat_6_desc:
        "All photo processing runs locally on your PC. Your API keys remain in your local config.json file—never routed through third-party servers.",
      how_kicker: "◆ Workflow",
      how_title: "From Raw Snapshot to Ready-to-Post in Three Steps.",
      how_sub: "Designed to eliminate repetitive cropping, color fixing, and listing rewrites.",
      step_1_title: "Drop or Paste Photos",
      step_1_desc:
        "Drag and drop JPG, PNG, or WEBP photos straight into the gallery, or press Ctrl+V to paste screenshots directly from your clipboard.",
      step_2_title: "Process in One Click",
      step_2_desc:
        "Listing Studio AI removes distracting backgrounds, balances indoor lighting, frames the garment at 1200×1200, and adds a natural studio shadow.",
      step_3_title: "Compare, Generate & Copy",
      step_3_desc:
        "Inspect results with the interactive Split-Wipe preview, generate marketplace-ready copy with your chosen AI provider, and copy directly to Vinted, Bazoš, or eBay.",
      show_kicker: "◆ Inside The Workbench",
      show_title: "Three Dedicated Tabs. Zero Clutter.",
      tab_1: "Listing & Photos",
      tab_2: "Backgrounds & Style",
      tab_3: "API Keys & Privacy",
      tab1_title: "Photo Gallery & AI Copy Side by Side",
      tab1_desc:
        "Load multiple garment angles at once, process the entire batch together, compare before/after with the wipe slider, and generate structured listing copy using the processed studio photos.",
      tab1_li1: "Drag-and-drop, file picker, and instant Ctrl+V clipboard paste",
      tab1_li2: "One-click Windows clipboard photo copy or JPG/PNG/WebP export",
      tab1_li3: "Marketplace presets for Vinted, Bazoš, and eBay",
      tab2_title: "Fine-Grained Cutout & Studio Controls",
      tab2_desc:
        "Choose between 6 rembg neural cutout models, preview background swatches live, and dial in brightness, contrast, sharpness, padding, and soft studio drop shadows.",
      tab2_li1: "6 cutout models with automatic fallback if weights fail",
      tab2_li2: "Studio Light (#F2F3F5), White, Black, Gray, Checkerboard & Custom HEX",
      tab2_li3: "Padding 0–22% and Square 1200×1200, 1080×1080, or Original Aspect",
      tab3_title: "Bring Your Own Key — Zero Lock-In",
      tab3_desc:
        "Store API keys locally for NVIDIA NIM, Gemini, OpenAI, Groq, and DeepSeek. Switch providers or custom model IDs anytime with masked key visibility.",
      tab3_li1: "Vision + Text support for NVIDIA, Gemini, OpenAI, and Groq",
      tab3_li2: "Text-only DeepSeek mode using Product Notes",
      tab3_li3: "Saved locally beside the app in config.json",
      dl_kicker: "◆ Official Windows Release",
      dl_title: "Download Listing Studio AI",
      dl_sub: "Standalone Windows executable. No Python installation or setup wizard required.",
      dl_edition: "v2.0 Obsidian Atelier Edition • Standalone Windows Desktop App",
      dl_btn: "↓ Download .exe (124.3 MiB)",
      spec_os_lbl: "Operating System",
      spec_pkg_lbl: "Package",
      spec_size_lbl: "File Size",
      spec_lang_lbl: "Languages",
      copy_hash: "Copy SHA-256",
      dl_note_1: "• First cutout run automatically downloads the bria-rmbg model weights locally for offline reuse.",
      dl_note_2: "• If Windows SmartScreen prompts on first launch of an unsigned standalone .exe, choose \"More info\" → \"Run anyway\".",
      faq_kicker: "◆ Questions & Answers",
      faq_title: "Frequently Asked Questions",
      faq_q1: "Do I need Python or extra libraries installed to run Listing Studio AI?",
      faq_a1: "No. Listing Studio AI.exe is packaged as a standalone Windows 64-bit executable with its Python runtime, CustomTkinter interface, and image processing pipeline bundled inside.",
      faq_q2: "Are my product photos uploaded to your servers?",
      faq_a2: "No. Background removal, studio lighting, and framing run locally on your Windows PC. Images are only sent to an AI provider when you explicitly click Generate Listing using your own API key.",
      faq_q3: "How do AI API keys work and which providers are supported?",
      faq_a3: "Listing Studio AI uses a Bring-Your-Own-Key (BYOK) model with zero middleman fees. Paste your API key in the API Keys tab for NVIDIA NIM, Google Gemini, OpenAI, Groq, or DeepSeek—all stored locally in config.json.",
      faq_q4: "Why does the very first background removal take a bit longer?",
      faq_a4: "On the first run of bria-rmbg (or another selected rembg model), the model weights are downloaded and cached locally on your computer. Every subsequent photo cutout runs directly from that local cache.",
      faq_q5: "Why does it fix t-shirt colors instead of washing them out?",
      faq_a5: "The Studio Lighting & Clarity pipeline estimates ambient color casts in linear RGB space and builds a CIELAB dominant-fabric mask so printed logos, sage greens, pastel blues, creams, and deep blacks stay true to life.",
      faq_q6: "Does it support Slovak and Vinted / Bazoš listings?",
      faq_a6: "Yes. You can select Slovenčina (SK) right from the animated startup screen or header switcher, and target Vinted, Bazoš, or eBay directly in the AI Listing Generator.",
      footer_sub: "Obsidian Atelier • Windows",
      footer_copy: "Built for Vinted, Bazoš & eBay resellers.",
      toast_hash: "SHA-256 checksum copied to clipboard.",
      toast_dl: "Starting download: Listing Studio AI.exe",
    },
    sk: {
      brand_sub: "Atelier Edícia",
      nav_about: "O aplikácii",
      nav_how: "Ako to funguje",
      nav_showcase: "Štúdio",
      nav_faq: "FAQ",
      nav_download: "Stiahnuť",
      nav_cta: "Stiahnuť .exe",
      hero_kicker: "◆ Atelier Edícia • Windows 10 / 11",
      hero_title_1: "Fotky z izby premenené na",
      hero_title_2: "Luxusný butik.",
      hero_desc:
        "Presné AI vyrezanie pozadia, verné štúdiové vyváženie farieb a AI texty pre Vinted, Bazoš a eBay — všetko lokálne vo Windows bez mesačných poplatkov.",
      hero_btn_dl: "↓ Stiahnuť pre Windows",
      hero_btn_how: "Ako to funguje",
      trust_1: "Lokálne AI vyrezanie (bria-rmbg)",
      trust_2: "6 jazykov vrátane slovenčiny",
      trust_3: "Fotky ostávajú u vás v PC",
      win_ready: "AI Výrez pripravený",
      badge_before: "ORIGINÁL",
      badge_after: "ŠTÚDIO",
      ctrl_backdrop: "Pozadie:",
      bg_studio: "Štúdio",
      bg_white: "Biela",
      bg_black: "Čierna",
      bg_gold: "Zlatá",
      ctrl_wipe: "Posuv",
      about_kicker: "◆ O Listing Studio AI",
      about_title: "Vytvorené pre predajcov, ktorým záleží na prezentácii.",
      about_sub:
        "Čisté produktové fotky a presný popis predávajú rýchlejšie. Listing Studio AI spája štúdiové spracovanie obrazu a moderné AI modely v jednom elegantnom prostredí.",
      feat_1_title: "Presné AI vyrezanie pozadia",
      feat_1_desc:
        "Modely bria-rmbg a BiRefNet s čistením okrajov, vyplnením dierok v maske, odstránením šumu a dekontamináciou hrán.",
      feat_2_title: "Verné štúdiové svetlo a farby",
      feat_2_desc:
        "Vyváženie bielej v lineárnom priestore odstráni žltý izbový nádych, zatiaľ čo CIELAB maska chráni logá, zelenú, modrú, krémovú aj čiernu.",
      feat_3_title: "Luxusné pozadia a tieň",
      feat_3_desc:
        "Umiestnite oblečenie na Studio Light (#F2F3F5), bielu, čiernu, sivú, šachovnicu alebo vlastný HEX odtieň s jemným štúdiovým tieňom.",
      feat_4_title: "AI generátor inzerátov",
      feat_4_desc:
        "Pripojte NVIDIA, Gemini, OpenAI, Groq alebo DeepSeek a vygenerujte pútavý názov, popis stavu a tagy pre Vinted, Bazoš a eBay.",
      feat_5_title: "6-jazykové prostredie",
      feat_5_desc:
        "Štartuje s animovaným výberom jazyka a umožňuje okamžité prepínanie medzi slovenčinou, angličtinou, češtinou, nemčinou, poľštinou a španielčinou.",
      feat_6_title: "Súkromie na prvom mieste",
      feat_6_desc:
        "Všetky úpravy fotiek prebiehajú priamo vo vašom PC. API kľúče sa ukladajú iba lokálne do súboru config.json.",
      how_kicker: "◆ Postup",
      how_title: "Od bežnej fotky k hotovému inzerátu v troch krokoch.",
      how_sub: "Navrhnuté tak, aby ste už nemuseli ručne orezávať fotky a opravovať farby.",
      step_1_title: "Nahrajte alebo vložte fotky",
      step_1_desc:
        "Pretiahnite JPG, PNG alebo WEBP fotky priamo do galérie, alebo stlačte Ctrl+V pre okamžité vloženie zo schránky.",
      step_2_title: "Spracujte jedným kliknutím",
      step_2_desc:
        "Listing Studio AI odstráni rušivé pozadie, zjednotí osvetlenie, zarovná produkt na 1200×1200 a pridá jemný štúdiový tieň.",
      step_3_title: "Porovnajte a publikujte",
      step_3_desc:
        "Skontrolujte výsledok v interaktívnom Split-Wipe náhľade, vygenerujte text inzerátu a skopírujte fotku aj popis na Vinted, Bazoš či eBay.",
      show_kicker: "◆ Pohľad do štúdia",
      show_title: "Tri prehľadné karty. Žiadny neporiadok.",
      tab_1: "Inzerát a fotky",
      tab_2: "Pozadia a štýl",
      tab_3: "API kľúče a súkromie",
      tab1_title: "Galéria fotiek a AI text vedľa seba",
      tab1_desc:
        "Nahrajte viacero uhlov produktu naraz, spracujte ich hromadne, porovnajte pred/po posuvníkom a vygenerujte inzerát priamo z vyčistených fotiek.",
      tab1_li1: "Drag-and-drop, výber súborov aj okamžité vloženie cez Ctrl+V",
      tab1_li2: "Kopírovanie fotky do schránky jedným klikom alebo export JPG/PNG/WebP",
      tab1_li3: "Predvoľby priamo pre Vinted, Bazoš a eBay",
      tab2_title: "Detailné ovládanie výrezu a štúdia",
      tab2_desc:
        "Vyberte si zo 6 rembg modelov, sledujte živý náhľad pozadia a dolaďte jas, kontrast, ostrosť, okraje a štúdiový tieň.",
      tab2_li1: "6 modelov pre vyrezanie s automatickou zálohou pri chybe",
      tab2_li2: "Studio Light (#F2F3F5), biela, čierna, sivá, šachovnica a vlastný HEX",
      tab2_li3: "Okraj 0–22 % a rozmer 1200×1200, 1080×1080 alebo pôvodný pomer",
      tab3_title: "Vlastný API kľúč — bez predplatného",
      tab3_desc:
        "Uložte si API kľúče lokálne pre NVIDIA NIM, Gemini, OpenAI, Groq a DeepSeek. Prepínajte modely kedykoľvek s bezpečným maskovaním.",
      tab3_li1: "Podpora obrazu + textu pre NVIDIA, Gemini, OpenAI a Groq",
      tab3_li2: "Textový režim pre DeepSeek s využitím poznámok o produkte",
      tab3_li3: "Uložené lokálne vedľa aplikácie v config.json",
      dl_kicker: "◆ Oficiálna verzia pre Windows",
      dl_title: "Stiahnite si Listing Studio AI",
      dl_sub: "Samostatný spustiteľný súbor pre Windows. Netreba inštalovať Python ani žiadne balíky.",
      dl_edition: "v2.0 Obsidian Atelier Edícia • Samostatná Windows aplikácia",
      dl_btn: "↓ Stiahnuť .exe (124,3 MiB)",
      spec_os_lbl: "Operačný systém",
      spec_pkg_lbl: "Balík",
      spec_size_lbl: "Veľkosť",
      spec_lang_lbl: "Jazyky",
      copy_hash: "Kopírovať SHA-256",
      dl_note_1: "• Pri prvom vyrezaní pozadia sa model bria-rmbg automaticky stiahne do lokálnej pamäte pre ďalšie offline použitie.",
      dl_note_2: "• Ak sa pri prvom spustení zobrazí Windows SmartScreen, kliknite na „Ďalšie informácie“ → „Spustiť napriek tomu“.",
      faq_kicker: "◆ Otázky a odpovede",
      faq_title: "Často kladené otázky",
      faq_q1: "Potrebujem mať v PC nainštalovaný Python alebo ďalšie knižnice?",
      faq_a1: "Nie. Listing Studio AI.exe je zabalený ako samostatná 64-bitová Windows aplikácia vrátane rozhrania aj obrazového enginu.",
      faq_q2: "Nahrávajú sa moje fotky na cudzie servery?",
      faq_a2: "Nie. Odstraňovanie pozadia aj úprava svetla bežia lokálne na vašom PC. Fotky sa odošlú AI poskytovateľovi len vtedy, keď kliknete na Vygenerovať inzerát s vaším vlastným kľúčom.",
      faq_q3: "Ako fungujú API kľúče a ktorí poskytovatelia sú podporovaní?",
      faq_a3: "Aplikácia funguje na princípe vlastného kľúča (BYOK) bez sprostredkovateľských poplatkov. Zadajte svoj kľúč v karte API Kľúče pre NVIDIA NIM, Google Gemini, OpenAI, Groq alebo DeepSeek.",
      faq_q4: "Prečo trvá úplne prvé odstránenie pozadia o niečo dlhšie?",
      faq_a4: "Pri prvom použití modelu bria-rmbg sa stiahnu jeho váhy do lokálnej cache vo vašom počítači. Každá ďalšia fotka sa už spracuje okamžite z disku.",
      faq_q5: "Ako dokáže opraviť farby trička bez toho, aby ich vybledlo?",
      faq_a5: "Algoritmus Štúdiové svetlo a ostrosť vyhodnocuje teplotu svetla v lineárnom RGB priestore a pomocou CIELAB masky chráni logá, zelené, modré, krémové aj čierne odtiene.",
      faq_q6: "Podporuje aplikácia slovenčinu a inzeráty pre Vinted a Bazoš?",
      faq_a6: "Áno. Slovenčinu (SK) si môžete zvoliť hneď na uvítacej obrazovke alebo v hornej lište a priamo zacieliť texty na Vinted, Bazoš alebo eBay.",
      footer_sub: "Obsidian Atelier • Windows",
      footer_copy: "Vytvorené pre predajcov na Vinted, Bazoši a eBay.",
      toast_hash: "SHA-256 odtlačok bol skopírovaný do schránky.",
      toast_dl: "Spúšťam sťahovanie: Listing Studio AI.exe",
    },
  };

  let currentLang = "en";

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  function applyLang(lang) {
    currentLang = I18N[lang] ? lang : "en";
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });
  }

  // Language switcher
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });

  // Mobile nav toggle
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // Scroll progress hairline
  const progressBar = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    if (!progressBar) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? (window.scrollY / h) * 100 : 0;
    progressBar.style.width = pct.toFixed(2) + "%";
  }, { passive: true });

  // Scroll reveal animations
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll("[data-reveal]").forEach((el) => revealObserver.observe(el));

  // Mouse-tracking gold spotlight on feature cards
  document.querySelectorAll("[data-spotlight]").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - rect.left + "px");
      card.style.setProperty("--my", e.clientY - rect.top + "px");
    });
  });

  // Interactive Hero Split-Wipe Preview
  const splitStage = document.getElementById("splitStage");
  const splitBefore = document.getElementById("splitBefore");
  const splitAfter = document.getElementById("splitAfter");
  const splitDivider = document.getElementById("splitDivider");
  const wipeRange = document.getElementById("wipeRange");

  function setWipePct(pct) {
    const clamped = Math.max(8, Math.min(92, Number(pct)));
    if (splitBefore) splitBefore.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    if (splitDivider) splitDivider.style.left = clamped + "%";
    if (wipeRange) wipeRange.value = String(Math.round(clamped));
  }

  if (wipeRange) {
    wipeRange.addEventListener("input", (e) => setWipePct(e.target.value));
  }

  if (splitStage) {
    let dragging = false;
    const updateFromPointer = (clientX) => {
      const rect = splitStage.getBoundingClientRect();
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setWipePct(pct);
    };
    splitStage.addEventListener("pointerdown", (e) => {
      dragging = true;
      splitStage.setPointerCapture(e.pointerId);
      updateFromPointer(e.clientX);
    });
    splitStage.addEventListener("pointermove", (e) => {
      if (dragging) updateFromPointer(e.clientX);
    });
    splitStage.addEventListener("pointerup", () => { dragging = false; });
    splitStage.addEventListener("pointercancel", () => { dragging = false; });
  }

  // Backdrop preset switcher on hero stage
  document.querySelectorAll("[data-bg-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-bg-choice]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (splitAfter) splitAfter.setAttribute("data-bg", btn.dataset.bgChoice);
    });
  });

  // Showcase workspace tabs
  document.querySelectorAll(".showcase-tab").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      const targetId = tabBtn.dataset.tab;
      document.querySelectorAll(".showcase-tab").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".showcase-panel").forEach((p) => p.classList.remove("active"));
      tabBtn.classList.add("active");
      const panel = document.getElementById(targetId);
      if (panel) panel.classList.add("active");
    });
  });

  // FAQ Accordion
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      const wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((it) => it.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
    });
  });

  // Copy SHA-256 & Download toast feedback
  const copyHashBtn = document.getElementById("copyHashBtn");
  const shaCode = document.getElementById("sha256Code");
  if (copyHashBtn && shaCode) {
    copyHashBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(shaCode.textContent.trim());
        showToast(I18N[currentLang].toast_hash);
      } catch (_e) {
        showToast(shaCode.textContent.trim());
      }
    });
  }

  const downloadBtn = document.getElementById("downloadExeBtn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      showToast(I18N[currentLang].toast_dl);
    });
  }

  // Subtle Ambient Gold Particle Canvas
  const canvas = document.getElementById("atelier-particles");
  if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0;
    const motes = Array.from({ length: 34 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -0.00008 - Math.random() * 0.00022,
      a: 0.14 + Math.random() * 0.34,
    }));

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);
    resize();

    function drawParticles() {
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.x = (m.x + m.vx + 1) % 1;
        m.y = (m.y + m.vy + 1) % 1;
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(241, 212, 131, ${m.a})`;
        ctx.fill();
      }
      requestAnimationFrame(drawParticles);
    }
    drawParticles();
  }
})();

const dict = {
  zh: {
    skip: "跳到內容",
    menu: "選單",
    role: "Application Engineer",
    roleSub: "Driver IC 驗證與測試自動化",
    navAbout: "關於",
    navExp: "經歷",
    navProj: "專案",
    navSkill: "技能",
    navContact: "聯絡",
    loc: "新竹市",
    hello: "Paul Shiau",
    lede: "顯示驅動 IC 應用工程師。先前在友達做 OLED / Micro-LED 陣列電路，目前在 Samsung 做 driver IC 驗證與客戶支援，並把自動化與 AI 工具用在日常驗證流程。",
    m1: "設定時間 1 天 → 5 分鐘",
    m2: "配置時間 1 週 → 2 小時",
    m3: "草稿時間 1 週 → 1 天",
    m4k: "專利",
    m4: "2 項公司核准",
    expTitle: "經歷",
    now: "現在",
    job1role: "Application Engineer / FAE · 竹北",
    job1a: "在 FPGA、COB、ECOF 平台驗證 display driver IC；比對內部與客戶規格差異，執行功能、時序與電性測試。",
    job1b: "參與 IC 規格定義與驗證規劃，並到客戶端做 bring-up、除錯、規格澄清與驗收。",
    job1c: "日常以英文與韓國總部及國際客戶協作。",
    job1d: "把生成式 AI 用在規格解析、測項設計、log 分析與重複驗證工作，並開發內部自動化工具。",
    job2co: "友達光電 AUO",
    job2role: "Array Circuit Design Engineer",
    job2a: "設計 OLED / Micro-LED 面板陣列類比電路（GOA、pixel、compensation）與 panel layout，從提案做到量產。",
    job2b: "負責 3 個量產品電路；熟悉 GOA / pixel waveform 與電路到面板的物理對應。",
    job2c: "支援量產與試產線，用 SPICE 與實驗設計排除面板問題；設計實驗光罩做新技術驗證與根因分析。",
    projTitle: "專案",
    gWork: "工作自動化",
    p1t: "內部知識 RAG + MCP + Monitor",
    p1d: "在公司內網條件下準備可離線部署的 RAG 流程：文件切塊、向量化、索引與查詢。搭配 MCP 伺服器讓內部 AI 能呼叫工具，並用 C# monitor app 看服務狀態。",
    p2t: "Timing waveform initial code generator",
    p2d: "依 timing waveform 自動產生 initial code，減少手寫暫存器與時序設定的重複勞動。",
    p3t: "Initial code → short code transfer",
    p3d: "把較長的 initial code 轉成現場較好用的 short code，降低人工改寫與漏改風險。",
    p4t: "日常事務自動化 Skills",
    p4d: "把規格整理、重複查核、格式轉換、例行回報等瑣事收成可重用的 AI skill。",
    p5d: "從 datasheet 與客戶 FIAA 規則自動枚舉可用暫存器組合，並內建檢查。設定時間從約 1 天降到 5 分鐘。",
    p6d: "依客戶面板規格計算解析度、OSC、BC table、GOA timing 與 power sequence。配置時間從約 1 週降到 2 小時。",
    p7d: "從標準化 raw data 產生暫存器文件，並自動做格式與邏輯檢查。草稿時間從約 1 週降到 1 天。",
    wip: "進行中",
    p8d: "整合 FPGA、logic analyzer 與 oscilloscope，自動擷取 command / response。目標是把重複 IC 驗證從約 1 個月縮到約 1 週。",
    gSide: "個人專案",
    p9t: "自架伺服器、網域與官方網站",
    p9d: "租用 VPS，以 SSH 部署；用 Cloudflare 管網域與 HTTPS，Caddy 做反向代理與靜態站。",
    p10t: "自動交易與監控系統",
    p10d: "C# WPF 桌面程式、即時狀態面板、VPS 背景服務、通知與健康檢查。",
    skillTitle: "技能",
    sk1: "Driver IC / 驗證",
    sk2: "程式 / 自動化",
    sk3: "電路 / 顯示",
    sk4: "測試 / 硬體",
    sk4d: "Logic analyzer、oscilloscope、FPGA control、實驗光罩設計",
    sk5: "系統 / 部署",
    sk6: "語言",
    sk6d: "中文（母語）、英文（工作溝通）",
    patTitle: "專利與學歷",
    pat1: "圓形面板 RC compensation，改善顯示均勻度與 Mura",
    pat2: "7T2C PWM pixel circuit，用於 OLED / panel driving",
    edu1: "國立中興大學 · 光電碩士 · 2018–2021",
    edu1d: "半導體物理、平面顯示器製程、元件模擬。論文：穿戴式非酵素葡萄糖感測器",
    edu2: "輔仁大學 · 物理學士",
    edu2d: "物理、電磁學、光學、近代物理",
    contactTitle: "聯絡",
  },
  en: {
    skip: "Skip to content",
    menu: "Menu",
    role: "Application Engineer",
    roleSub: "Driver IC verification and test automation",
    navAbout: "About",
    navExp: "Experience",
    navProj: "Projects",
    navSkill: "Skills",
    navContact: "Contact",
    loc: "Hsinchu City",
    hello: "Paul Shiau",
    lede: "Display driver IC application engineer. Previously designed OLED / Micro-LED array circuits at AUO. Now verifying Samsung driver ICs and supporting customers, with automation and AI tools in the daily verification flow.",
    m1: "Setup time 1 day → 5 min",
    m2: "Configuration 1 week → 2 hr",
    m3: "Draft time 1 week → 1 day",
    m4k: "Patents",
    m4: "2 company-approved",
    expTitle: "Experience",
    now: "Present",
    job1role: "Application Engineer / FAE · Zhubei",
    job1a: "Verified display driver ICs on FPGA, COB, and ECOF; compared internal vs customer specs; ran functional, timing, and electrical tests.",
    job1b: "Contributed to IC spec definition and verification planning, and traveled to customer sites for bring-up, debug, and acceptance.",
    job1c: "Collaborated daily in English with Korea HQ and international customers.",
    job1d: "Applied generative AI to spec parsing, test design, log analysis, and repetitive verification work, and built internal automation tools.",
    job2co: "AUO Corporation",
    job2role: "Array Circuit Design Engineer",
    job2a: "Designed OLED / Micro-LED panel array analog circuits (GOA, pixel, compensation) and panel layout from proposal through production.",
    job2b: "Owned circuit design for 3 mass-production programs; strong grasp of GOA / pixel waveforms and circuit-to-panel physics.",
    job2c: "Supported volume and pilot lines; resolved panel issues with SPICE and designed experiments; designed experimental photomasks for new technology and root cause.",
    projTitle: "Projects",
    gWork: "Work automation",
    p1t: "Internal RAG + MCP + monitor",
    p1d: "Prepared an offline-deployable RAG flow for a company intranet: chunking, embeddings, indexing, and query. Paired it with an MCP server so internal AI can call tools, plus a C# monitor app for service status.",
    p2t: "Timing waveform initial code generator",
    p2d: "Generates initial code from timing waveforms, cutting repetitive register and timing setup.",
    p3t: "Initial code → short code transfer",
    p3d: "Converts longer initial code into shorter field-ready code, reducing manual rewrite mistakes.",
    p4t: "Automation skills for daily work",
    p4d: "Packaged recurring chores — spec cleanup, checks, format conversion, routine reports — into reusable AI skills.",
    p5d: "Enumerates supported register combinations from datasheets and customer FIAA rules, with built-in checks. Setup time dropped from about 1 day to 5 minutes.",
    p6d: "Computes resolution, OSC, BC table, GOA timing, and power sequence from customer panel specs. Configuration time dropped from about 1 week to 2 hours.",
    p7d: "Generates register documentation from standardized raw data, with format and logic checks. Draft time dropped from about 1 week to 1 day.",
    wip: "In progress",
    p8d: "Integrates FPGA, logic analyzer, and oscilloscope for automated command/response capture. Target: cut repetitive IC verification from about 1 month to about 1 week.",
    gSide: "Personal projects",
    p9t: "Self-hosted server, domain, and official site",
    p9d: "Rented a VPS and deployed over SSH; used Cloudflare for domain and HTTPS, and Caddy as reverse proxy / static host.",
    p10t: "Automated trading and monitoring systems",
    p10d: "C# WPF desktop apps, live status panels, VPS background services, notifications, and health checks.",
    skillTitle: "Skills",
    sk1: "Driver IC / verification",
    sk2: "Programming / automation",
    sk3: "Circuits / display",
    sk4: "Test / hardware",
    sk4d: "Logic analyzer, oscilloscope, FPGA control, experimental photomask design",
    sk5: "Systems / deploy",
    sk6: "Languages",
    sk6d: "Mandarin (native), English (professional working proficiency)",
    patTitle: "Patents and education",
    pat1: "Circular panel RC compensation for display uniformity and Mura",
    pat2: "7T2C PWM pixel circuit for OLED / panel driving",
    edu1: "National Chung Hsing University · M.S. Optoelectronics · 2018–2021",
    edu1d: "Semiconductor physics, flat-panel process, device simulation. Thesis: wearable non-enzymatic glucose sensor",
    edu2: "Fu Jen Catholic University · B.S. Physics",
    edu2d: "Physics, electromagnetism, optics, modern physics",
    contactTitle: "Contact",
  },
};

const langBtn = document.getElementById("langBtn");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

function apply(lang) {
  const pack = dict[lang];
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (pack[key]) el.textContent = pack[key];
  });
  langBtn.textContent = lang === "zh" ? "EN" : "中文";
  localStorage.setItem("resume-lang", lang);
}

let lang = localStorage.getItem("resume-lang") || "zh";
apply(lang);

langBtn.addEventListener("click", () => {
  lang = lang === "zh" ? "en" : "zh";
  apply(lang);
});

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

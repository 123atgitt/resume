const dict = {
  zh: {
    skip: "跳到內容",
    navAbout: "關於",
    navExp: "經歷",
    navProj: "專案",
    navSkill: "技能",
    navContact: "聯絡",
    menu: "選單",
    eyebrow: "新竹 · 目前開放合適的機會",
    role: "Application Engineer｜驗證 · 電路 · AI 自動化",
    lede: "從 OLED / Micro-LED 陣列電路做到量產，再到 Samsung 驅動 IC 驗證與客戶現場支援。日常熟練使用生成式 AI、RAG 與自動化工具，適合需要能快速理解問題、並把 AI 用進實際工作的職位。",
    ctaWork: "看專案",
    loc: "新竹市",
    m1: "FIAA 設定時間",
    m2: "DDI 參數配置",
    m3: "Datasheet 草稿",
    m4: "公司核准專利",
    aboutTitle: "關於我",
    about1: "我是顯示驅動 IC 應用工程師，背景是物理與光電。在友達做過 OLED / Micro-LED 陣列類比電路與 layout，從提案、實驗光罩到量產問題排除。目前在 Samsung 做 driver IC 驗證，平台包含 FPGA、COB、ECOF，並支援客戶端 bring-up 與規格對焦。",
    about2: "工作上習慣把重複流程做成工具：C、VBA、Excel、Python，以及生成式 AI、RAG、MCP。目標是讓設定、查規格、寫初期 code、整理 log 這些事，從用天計算變成用分鐘或小時計算。目前開放合適的機會，希望找到能真正用上這些能力的工作。",
    expTitle: "工作經歷",
    now: "現在",
    job1role: "Application Engineer / FAE · 竹北",
    job1a: "在 FPGA、COB、ECOF 平台驗證 display driver IC；比對內部與客戶規格差異，執行功能、時序與電性測試。",
    job1b: "參與 IC 規格定義與驗證規劃，並到客戶端做 bring-up、除錯、規格澄清與驗收。",
    job1c: "日常以英文與韓國總部及國際客戶協作。",
    job1d: "把生成式 AI 用在規格解析、測項設計、log 分析與重複驗證工作，並開發內部自動化工具。",
    job2co: "友達光電 AUO",
    job2role: "Array Circuit Design Engineer · 2 年 10 個月",
    job2a: "設計 OLED / Micro-LED 面板陣列類比電路（GOA、pixel、compensation）與 panel layout，從提案做到量產。",
    job2b: "負責 3 個量產品電路；熟悉 GOA / pixel waveform 與電路到面板的物理對應。",
    job2c: "支援量產與試產線，用 SPICE 與實驗設計排除面板問題；設計實驗光罩做新技術驗證與根因分析。",
    job2d: "兩項公司核准專利：7T2C PWM pixel circuit；圓形面板 RC compensation。",
    projTitle: "專案",
    filterAll: "全部",
    filterWork: "工作自動化",
    filterSide: "個人系統",
    gWork: "工作自動化 · 含 AI",
    p1t: "內部知識 RAG + MCP + Monitor",
    p1d: "可搜尋 4 顆 IC 的內部文件，並協助處理大多數 IC 操作問題。流程包含文件切塊、向量化、索引與查詢；搭配 MCP 伺服器讓內部 AI 能呼叫工具，並用 C# monitor app 看服務狀態。文件留在公司內網。",
    p2t: "Timing waveform initial code generator",
    p2d: "依 timing waveform 自動產生 initial code，減少手寫暫存器與時序設定的重複勞動，讓驗證起步從對波形、抄設定，變成先產出可檢查的初稿。",
    p3t: "Initial code → short code transfer",
    p3d: "把較長的 initial code 轉成現場較好用的 short code，做成可執行工具，降低人工改寫與漏改風險。",
    p4t: "日常事務自動化 Skills",
    p4d: "把規格整理、重複查核、格式轉換、例行回報等瑣事收成可重用的 AI skill，讓同一套步驟可以反覆執行，而不是每次重講一遍。",
    p5d: "從 datasheet 與客戶 FIAA 規則自動枚舉可用暫存器組合，並內建檢查。設定時間從約 1 天降到 5 分鐘。",
    p6d: "依客戶面板規格計算解析度、OSC、BC table、GOA timing 與 power sequence。配置時間從約 1 週降到 2 小時。",
    p7d: "從標準化 raw data 產生暫存器文件，並自動做格式與邏輯檢查。草稿時間從約 1 週降到 1 天。",
    gSide: "個人時間 · 系統與產品",
    p9t: "自架伺服器、網域與官方網站",
    p9d: "租用 VPS，以 SSH 部署；用 Cloudflare 管網域與 HTTPS，Caddy 做反向代理與靜態站。做過官方網站、狀態檢查與後續維運。這套能力同樣用在監控與自動化服務上線。",
    p10t: "監控與自動化系統",
    p10d: "個人時間做過多套監控與自動化工具：C# WPF 桌面程式、即時狀態面板、VPS 上的背景服務、通知與健康檢查。重點放在資料取得、狀態可視化、部署與長時間運行。",
    skillTitle: "技能",
    sk1: "Driver IC / 驗證",
    sk2: "程式 / 自動化",
    sk3: "電路 / 顯示",
    sk4: "測試 / 硬體",
    sk4d: ["Logic analyzer", "oscilloscope", "FPGA control", "實驗光罩設計"],
    sk5: "系統 / 部署",
    sk6: "語言",
    sk6d: ["中文（母語）", "英文（工作溝通）"],
    patTitle: "專利",
    pat1: "圓形面板 RC compensation，改善顯示均勻度與 Mura",
    pat2: "7T2C PWM pixel circuit，用於 OLED / panel driving",
    eduTitle: "學歷",
    edu1: "國立中興大學 · 光電碩士",
    edu1d: "半導體物理、平面顯示製程、元件模擬。論文：穿戴式非酵素葡萄糖感測器",
    edu2: "輔仁大學 · 物理學士",
    edu2d: "物理、電磁、光學、近代物理",
    contactTitle: "聯絡",
    toTop: "回到頂部",
    foot: "履歷網站",
  },
  en: {
    skip: "Skip to content",
    navAbout: "About",
    navExp: "Experience",
    navProj: "Projects",
    navSkill: "Skills",
    navContact: "Contact",
    menu: "Menu",
    eyebrow: "Hsinchu · Open to the right opportunity",
    role: "Application Engineer | Verification · Circuits · AI automation",
    lede: "I took OLED / Micro-LED array circuits from proposal to mass production, then moved into Samsung driver IC verification and on-site customer support. I use generative AI, RAG, and automation in daily work, and I am a fit for roles that need someone who can learn a problem quickly and put AI to practical use.",
    ctaWork: "View projects",
    loc: "Hsinchu City",
    m1: "FIAA setup time",
    m2: "DDI configuration",
    m3: "Datasheet draft",
    m4: "Company-approved patents",
    aboutTitle: "About",
    about1: "I am a display driver IC application engineer with a physics and optoelectronics background. At AUO I designed OLED / Micro-LED array analog circuits and layout, from proposal and experimental masks through production issues. At Samsung I verify driver ICs on FPGA, COB, and ECOF, and support customer bring-up and spec alignment.",
    about2: "I turn repetitive work into tools: C, VBA, Excel, Python, generative AI, RAG, and MCP. Setup, spec lookup, initial code, and log review should take minutes or hours, not days. I am open to the right opportunity, where these skills can be used well.",
    expTitle: "Experience",
    now: "Present",
    job1role: "Application Engineer / FAE · Zhubei",
    job1a: "Verified display driver ICs on FPGA, COB, and ECOF; compared internal vs customer specs; ran functional, timing, and electrical tests.",
    job1b: "Contributed to IC spec definition and verification planning, and traveled to customer sites for bring-up, debug, and acceptance.",
    job1c: "Collaborated daily in English with Korea HQ and international customers.",
    job1d: "Applied generative AI to spec parsing, test design, log analysis, and repetitive verification work, and built internal automation tools.",
    job2co: "AUO Corporation",
    job2role: "Array Circuit Design Engineer · 2 yrs 10 mos",
    job2a: "Designed OLED / Micro-LED panel array analog circuits (GOA, pixel, compensation) and panel layout from proposal through production.",
    job2b: "Owned circuit design for 3 mass-production programs; strong grasp of GOA / pixel waveforms and circuit-to-panel physics.",
    job2c: "Supported volume and pilot lines; resolved panel issues with SPICE and designed experiments; designed experimental photomasks for new technology and root cause.",
    job2d: "Two company-approved patents: 7T2C PWM pixel circuit; circular panel RC compensation.",
    projTitle: "Projects",
    filterAll: "All",
    filterWork: "Work automation",
    filterSide: "Personal systems",
    gWork: "Work automation · including AI",
    p1t: "Internal RAG + MCP + monitor",
    p1d: "Searches internal documents for 4 ICs and can help with most IC operation questions. The flow covers chunking, embeddings, indexing, and query, with an MCP server so internal AI can call tools, plus a C# monitor app for service status. Documents stay on the company network.",
    p2t: "Timing waveform initial code generator",
    p2d: "Generates initial code from timing waveforms, cutting repetitive register and timing setup so verification can start from a reviewable draft.",
    p3t: "Initial code → short code transfer",
    p3d: "Converts longer initial code into shorter field-ready code as an executable tool, reducing manual rewrite mistakes.",
    p4t: "Automation skills for daily work",
    p4d: "Packaged recurring chores — spec cleanup, checks, format conversion, routine reports — into reusable AI skills so the same steps can run again without rewriting the instructions.",
    p5d: "Enumerates supported register combinations from datasheets and customer FIAA rules, with built-in checks. Setup time dropped from about 1 day to 5 minutes.",
    p6d: "Computes resolution, OSC, BC table, GOA timing, and power sequence from customer panel specs. Configuration time dropped from about 1 week to 2 hours.",
    p7d: "Generates register documentation from standardized raw data, with format and logic checks. Draft time dropped from about 1 week to 1 day.",
    gSide: "Personal time · systems and product",
    p9t: "Self-hosted server, domain, and official site",
    p9d: "Rented a VPS and deployed over SSH; used Cloudflare for domain and HTTPS, and Caddy as reverse proxy / static host. Built the official site, health checks, and later operations. The same stack supports monitoring and automation services.",
    p10t: "Monitoring and automation systems",
    p10d: "Built several personal monitoring and automation tools: C# WPF desktop apps, live status panels, VPS background services, notifications, and health checks. The emphasis is data intake, visibility, deployment, and long-running operation.",
    skillTitle: "Skills",
    sk1: "Driver IC / verification",
    sk2: "Programming / automation",
    sk3: "Circuits / display",
    sk4: "Test / hardware",
    sk4d: ["Logic analyzer", "oscilloscope", "FPGA control", "experimental photomask"],
    sk5: "Systems / deploy",
    sk6: "Languages",
    sk6d: ["Mandarin (native)", "English (working)"],
    patTitle: "Patents",
    pat1: "Circular panel RC compensation for display uniformity and Mura",
    pat2: "7T2C PWM pixel circuit for OLED / panel driving",
    eduTitle: "Education",
    edu1: "National Chung Hsing University · M.S. Optoelectronics",
    edu1d: "Semiconductor physics, flat-panel process, device simulation. Thesis: wearable non-enzymatic glucose sensor",
    edu2: "Fu Jen Catholic University · B.S. Physics",
    edu2d: "Physics, electromagnetism, optics, modern physics",
    contactTitle: "Contact",
    toTop: "Back to top",
    foot: "Resume site",
  },
};

const langBtn = document.getElementById("langBtn");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const toTop = document.getElementById("toTop");

function apply(lang) {
  const pack = dict[lang];
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (typeof pack[key] === "string") el.textContent = pack[key];
  });
  document.querySelectorAll("[data-i18n-chips]").forEach((el) => {
    const key = el.getAttribute("data-i18n-chips");
    const items = pack[key];
    if (!Array.isArray(items)) return;
    el.replaceChildren(...items.map((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      return li;
    }));
  });
  langBtn.textContent = lang === "zh" ? "EN" : "中文";
  toTop.setAttribute("aria-label", pack.toTop);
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

const progress = document.getElementById("progress");
const sections = ["about", "experience", "projects", "skills", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? window.scrollY / max : 0;
  progress.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
  toTop.classList.toggle("show", window.scrollY > 420);
}

function updateActiveNav() {
  const mark = window.scrollY + 120;
  let current = "";
  sections.forEach((section) => {
    if (section.offsetTop <= mark) current = section.id;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
    current = "contact";
  }
  nav.querySelectorAll("a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}

window.addEventListener("scroll", () => {
  updateProgress();
  updateActiveNav();
}, { passive: true });

updateProgress();
updateActiveNav();

toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});

const filters = document.querySelectorAll(".filter");
function applyFilter(name) {
  filters.forEach((btn) => btn.classList.toggle("active", btn.dataset.filter === name));
  document.querySelectorAll("#projects [data-group]").forEach((el) => {
    el.classList.toggle("is-hidden", name !== "all" && el.dataset.group !== name);
  });
}
filters.forEach((btn) => {
  btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
});

document.querySelectorAll(".metric-card").forEach((link) => {
  link.addEventListener("click", () => applyFilter("all"));
});

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealItems = document.querySelectorAll(".section, .metric-card, .card, .skill-grid article");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}

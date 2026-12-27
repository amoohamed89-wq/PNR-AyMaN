const DEFAULT_DATA = {
  channel: {
    name: "PNR AyMaN",
    handle: "",
    tagline: "جيم بلاي احترافي، لقطات أسطورية، وشروحات ببجي موبايل وببجي بي سي",
    description: "أهلاً بيك في الموقع الرسمي لقناة PNR AyMaN.",
    logo: "assets/logo.jpg",
    heroImage: "assets/hero-bg.jpg",
    email: "amoohamed89@gmail.com",
    games: ["PUBG Mobile", "PUBG PC"]
  },
  live: {
    isLive: false,
    platform: "YouTube",
    title: "بث مباشر: رانك وسكريمات مع المتابعين",
    schedule: "كل يوم جمعة الساعة 8 مساءً بتوقيت القاهرة",
    url: "https://www.youtube.com/channel/UC6ViHMyefm5BsK-uPE6qrhA/live"
  },
  socials: [
    {
      id: "youtube",
      name: "YouTube",
      label: "يوتيوب",
      handle: "@PNR_AyMaN",
      description: "فيديوهات كاملة، لقطات كلاتش، وبث مباشر كل جمعة الساعة 8 مساءً.",
      url: "https://www.youtube.com/channel/UC6ViHMyefm5BsK-uPE6qrhA",
      cta: "اشترك الآن"
    },
    {
      id: "tiktok",
      name: "TikTok",
      label: "تيك توك",
      handle: "@ayman_abdelkader",
      description: "مقاطع سريعة وأقوى لقطات السنايبر والمواجهات.",
      url: "https://www.tiktok.com/@ayman_abdelkader",
      cta: "تابعنا على تيك توك"
    },
    {
      id: "facebook",
      name: "Facebook",
      label: "فيسبوك",
      handle: "@aymanabdelkaderr",
      description: "أخبار القناة، مواعيد الرومات، وتواصل مباشر مع الجمهور.",
      url: "https://www.facebook.com/aymanabdelkaderr",
      cta: "تابع الصفحة"
    }
  ],
  stats: [
    { value: "Mobile & PC", label: "محتوى مزدوج للمنصتين" },
    { value: "Daily", label: "لقطات ومواجهات جديدة" },
    { value: "Live", label: "رومات وبث مع المتابعين" },
    { value: "Pro", label: "أكواد حساسية وتحكم مجربة" }
  ],
  videos: [
    {
      id: "v1",
      title: "أقوى لقطات سنايبر وكلتشات رانك — PNR AyMaN",
      category: "لقطات",
      game: "PUBG Mobile",
      platform: "YouTube",
      duration: "08:42",
      date: "مثال — عدّل الرابط",
      url: "https://www.youtube.com/",
      thumbnail: "assets/hero-bg.jpg"
    },
    {
      id: "v2",
      title: "جيم بلاي كامل سولو ضد سكواد في إرانجل (PC)",
      category: "جيم بلاي",
      game: "PUBG PC",
      platform: "YouTube",
      duration: "16:15",
      date: "مثال — عدّل الرابط",
      url: "https://www.youtube.com/",
      thumbnail: "assets/hero-bg.jpg"
    },
    {
      id: "v3",
      title: "شرح أفضل إعدادات حساسية وجيروسكوب 2026",
      category: "شروحات",
      game: "PUBG Mobile",
      platform: "YouTube",
      duration: "06:30",
      date: "مثال — عدّل الرابط",
      url: "https://www.youtube.com/",
      thumbnail: "assets/hero-bg.jpg"
    }
  ],
  settings: {
    mobile: {
      label: "PUBG Mobile",
      subtitle: "إعدادات RedMagic 10 Pro — قيم مؤقتة قابلة للتعديل من ملف data.json",
      specs: [
        { label: "الجهاز", value: "RedMagic 10 Pro (ريد ماجيك 10 برو)" },
        { label: "طريقة اللعب", value: "4 أصابع / جيروسكوب كامل (Always On)" },
        { label: "الجرافيك", value: "Smooth / 120 FPS" },
        { label: "السيرفر", value: "Europe / Middle East" }
      ],
      codes: [
        {
          title: "كود الحساسية (Sensitivity Code) — مؤقت",
          code: "1-7435-8846-3421-0303-0728",
          note: "كود مؤقت مناسب للمواجهات القريبة والرش بالـ M416 مع الجيروسكوب"
        },
        {
          title: "كود التحكم 4 أصابع (Layout Code) — مؤقت",
          code: "7275-1794-4178-8556-303",
          note: "توزيع 4 أصابع سريع للاستجابة (السبابة اليسرى للإطلاق واليمنى للمنظار/البيك)"
        },
        {
          title: "ملخص الجيروسكوب (Always On)",
          code: "No Scope: 320% | Red Dot: 320% | 2x: 285% | 3x: 250% | 4x: 210% | 6x: 110% | 8x: 85%",
          note: "قيم مقترحة لـ 120 FPS — تقدر تعدلها بكودك الحقيقي لاحقاً"
        }
      ]
    },
    pc: {
      label: "PUBG PC",
      subtitle: "إعدادات ASUS ROG — قيم مؤقتة قابلة للتعديل من ملف data.json",
      specs: [
        { label: "الجهاز", value: "ASUS ROG (أسوس روج)" },
        { label: "الماوس / DPI", value: "800 DPI — Polling 1000Hz" },
        { label: "General / Vertical", value: "Gen: 38 — Vertical 1.05" },
        { label: "الجرافيك", value: "1920×1080 — Competitive (144Hz+)" }
      ],
      codes: [
        {
          title: "ملخص حساسية المناظير (Scope Sens) — مؤقت",
          code: "Gen: 38 | ADS: 34 | 2x: 34 | 3x: 35 | 4x: 35 | 6x: 32 | 8x: 22",
          note: "إعدادات احترافية مؤقتة لـ 800 DPI وثبات الرش"
        },
        {
          title: "إعدادات الماوس والجهاز (PC Setup)",
          code: "Device: ASUS ROG | DPI: 800 | Polling: 1000Hz | Mouse Accel: Off",
          note: "تقدر تضيف مواصفات الـ CPU وGPU وRAM لاحقاً من data.json"
        }
      ]
    }
  },
  about: {
    title: "عن قناة PNR AyMaN",
    story: "رحلة جيم بلاي بدأت بحب المنافسة والمتعة. بنقدم محتوى متنوع بين PUBG Mobile وPUBG PC يجمع بين الحماس واللعب النظيف.",
    highlights: [
      "تغطية مستمرة لأحدث تحديثات PUBG Mobile وPUBG PC",
      "بث مباشر ورومات مفتوحة للتفاعل مع المتابعين",
      "مشاركة إعدادات الحساسية والتحكم لتطوير مستواك"
    ]
  }
};

let state = {
  data: DEFAULT_DATA,
  category: "all",
  game: "all",
  settingsTab: "mobile"
};

const ICON_TEXT = {
  youtube: "YT",
  tiktok: "TT",
  facebook: "FB"
};

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
    showToast(successMsg);
  }
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderChannel(data) {
  const { channel, live, stats, socials, about } = data;
  document.title = channel.handle
    ? `${channel.name} | ${channel.handle} — الموقع الرسمي لقناة ببجي`
    : `${channel.name} — الموقع الرسمي لقناة ببجي`;

  document.getElementById("nav-name").textContent = channel.name;
  const navHandle = document.getElementById("nav-handle");
  if (navHandle) {
    navHandle.textContent = channel.handle || "";
    navHandle.style.display = channel.handle ? "" : "none";
  }
  document.getElementById("hero-title").textContent = channel.name;
  const heroHandleBadge = document.getElementById("hero-handle-badge");
  if (heroHandleBadge) {
    heroHandleBadge.textContent = channel.handle || "";
    heroHandleBadge.style.display = channel.handle ? "" : "none";
  }
  document.getElementById("hero-tagline").textContent = channel.tagline;

  const yt = socials.find((s) => s.id === "youtube");
  if (yt) {
    document.getElementById("hero-yt-btn").href = yt.url;
  }

  // Logo & Hero image
  ["nav-logo", "hero-logo", "about-logo"].forEach((id) => {
    const img = document.getElementById(id);
    if (img) img.src = channel.logo;
  });
  const heroBg = document.getElementById("hero-bg");
  if (heroBg) heroBg.style.backgroundImage = `url("${channel.heroImage}")`;

  // Stats
  document.getElementById("hero-stats").innerHTML = stats
    .map(
      (s) => `
      <div class="stat-card">
        <strong class="latin">${escapeHtml(s.value)}</strong>
        <span>${escapeHtml(s.label)}</span>
      </div>`
    )
    .join("");

  // Live
  const liveCard = document.getElementById("live-card");
  const navLivePill = document.getElementById("nav-live-pill");
  const navLiveText = document.getElementById("nav-live-text");
  const liveStatus = document.getElementById("live-status");

  if (live.isLive) {
    liveCard.classList.add("is-live");
    navLivePill.classList.add("is-live");
    navLiveText.textContent = "لايف الآن";
    liveStatus.textContent = `● مباشر الآن على ${live.platform}`;
  } else {
    liveCard.classList.remove("is-live");
    navLivePill.classList.remove("is-live");
    navLiveText.textContent = "جدول البث";
    liveStatus.textContent = `جدول البث المباشر (${live.platform})`;
  }
  document.getElementById("live-title").textContent = live.title;
  document.getElementById("live-schedule").textContent = live.schedule;
  document.getElementById("live-btn").href = live.url;

  // Platforms
  document.getElementById("platforms-grid").innerHTML = socials
    .map(
      (s) => `
      <a class="platform-card" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">
        <div class="platform-top">
          <span class="platform-icon ${escapeHtml(s.id)} latin">${escapeHtml(ICON_TEXT[s.id] || s.name.slice(0, 2).toUpperCase())}</span>
          <span class="platform-handle latin">${escapeHtml(s.handle)}</span>
        </div>
        <h3>${escapeHtml(s.label)} <small class="latin">(${escapeHtml(s.name)})</small></h3>
        <p>${escapeHtml(s.description)}</p>
        <span class="platform-link">${escapeHtml(s.cta)} ←</span>
      </a>`
    )
    .join("");

  // Footer links
  document.getElementById("footer-links").innerHTML = socials
    .map(
      (s) =>
        `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)}</a>`
    )
    .join("");

  // About
  document.getElementById("about-title").textContent = about.title;
  document.getElementById("about-story").textContent = about.story;
  document.getElementById("about-list").innerHTML = about.highlights
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  // Contact
  const emailEl = document.getElementById("contact-email");
  const mailtoBtn = document.getElementById("mailto-btn");
  emailEl.textContent = channel.email;
  mailtoBtn.href = `mailto:${channel.email}`;
  document.getElementById("copy-email-btn").onclick = () =>
    copyText(channel.email, "تم نسخ الإيميل بنجاح!");
}

function renderVideos() {
  const grid = document.getElementById("videos-grid");
  const filtered = state.data.videos.filter((v) => {
    const matchCat = state.category === "all" || v.category === state.category;
    const matchGame = state.game === "all" || v.game === state.game;
    return matchCat && matchGame;
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state">مفيش فيديوهات مطابقة للفلتر ده حالياً. جرّب اختيار "الكل".</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (v) => `
      <a class="video-card" href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer">
        <div class="video-thumb">
          <img src="${escapeHtml(v.thumbnail)}" alt="${escapeHtml(v.title)}" loading="lazy" />
          <span class="video-game latin">${escapeHtml(v.game)}</span>
          <span class="video-duration latin">${escapeHtml(v.duration)}</span>
        </div>
        <div class="video-body">
          <div class="video-meta">
            <span>${escapeHtml(v.category)} • ${escapeHtml(v.platform)}</span>
            <span>${escapeHtml(v.date)}</span>
          </div>
          <h3>${escapeHtml(v.title)}</h3>
          <span class="video-cta">شاهد الفيديو ←</span>
        </div>
      </a>`
    )
    .join("");
}

function renderSettings() {
  const panel = document.getElementById("settings-panel");
  const active = state.data.settings[state.settingsTab];
  if (!active) return;

  panel.innerHTML = `
    <p class="settings-subtitle">${escapeHtml(active.subtitle)}</p>
    <div class="specs-grid">
      ${active.specs
        .map(
          (spec) => `
          <div class="spec-box">
            <span>${escapeHtml(spec.label)}</span>
            <strong>${escapeHtml(spec.value)}</strong>
          </div>`
        )
        .join("")}
    </div>
    <div class="codes-grid">
      ${active.codes
        .map(
          (item, idx) => `
          <div class="code-card">
            <h3>${escapeHtml(item.title)}</h3>
            <div class="code-row">
              <span class="code-value">${escapeHtml(item.code)}</span>
              <button class="btn btn-primary btn-sm copy-code-btn" type="button" data-code-idx="${idx}">
                نسخ الكود
              </button>
            </div>
            <p>${escapeHtml(item.note)}</p>
          </div>`
        )
        .join("")}
    </div>
  `;

  panel.querySelectorAll(".copy-code-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.codeIdx);
      const code = active.codes[idx]?.code || "";
      copyText(code, "تم نسخ الكود! جاهز للصق في اللعبة");
    });
  });
}

function bindEvents() {
  // Mobile menu
  const toggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  toggle?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  // Filters
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const type = chip.dataset.filterType;
      const value = chip.dataset.value;
      document
        .querySelectorAll(`.chip[data-filter-type="${type}"]`)
        .forEach((el) => el.classList.remove("active"));
      chip.classList.add("active");
      state[type] = value;
      renderVideos();
    });
  });

  // Settings tabs
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      state.settingsTab = tab.dataset.tab;
      renderSettings();
    });
  });
}

async function init() {
  document.getElementById("year").textContent = new Date().getFullYear();
  try {
    const res = await fetch("data.json", { cache: "no-store" });
    if (res.ok) {
      state.data = await res.json();
    }
  } catch {
    // Fallback to DEFAULT_DATA when opened directly via file://
  }
  renderChannel(state.data);
  renderVideos();
  renderSettings();
  bindEvents();
}

init();

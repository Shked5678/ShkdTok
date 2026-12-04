(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const screen = $("#screen");

  const defaults = {
    theme: "pink",
    nav: "dark",
    profile: "A",
    appearance: "original"
  };

  let settings = { ...defaults };

  try {
    settings = {
      ...defaults,
      ...JSON.parse(localStorage.getItem("shked-settings") || "{}")
    };
  } catch (e) {}

  let profileTab = "Публикации";
  let bannerURL = "";

  function saveSettings() {
    localStorage.setItem("shked-settings", JSON.stringify(settings));
    applySettings();
  }

  function applySettings() {
    document.body.classList.remove(
      "theme-blue", "theme-pink", "theme-green",
      "nav-dark", "nav-glass"
    );

    document.body.classList.add("theme-" + settings.theme);
    document.body.classList.add("nav-" + settings.nav);
    document.body.classList.toggle(
      "glass-mode", settings.appearance === "glass"
    );
  }

  const extraStyles = document.createElement("style");

  extraStyles.textContent = `
    .page-title {
      font-size:25px;
      font-weight:800;
      margin:8px 0 22px;
    }

    .panel {
      background:var(--surface);
      border:1px solid var(--line);
      border-radius:18px;
      padding:17px;
      margin:12px 0;
    }

    .muted { color:var(--muted); }

    .setting-row {
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:12px;
      padding:14px 0;
      border-bottom:1px solid var(--line);
    }

    .setting-row:last-child { border:0; }

    .choice {
      border:1px solid var(--line);
      border-radius:13px;
      padding:10px 13px;
      background:#202027;
      color:white;
    }

    .choice.selected {
      border-color:var(--accent);
      color:var(--accent);
    }

    .profile-head {
      text-align:center;
      padding:20px 10px;
    }

    .profile-head.layout-b {
      display:flex;
      flex-direction:row-reverse;
      align-items:center;
      justify-content:space-between;
      text-align:left;
      flex-wrap:wrap;
    }

    .avatar {
      width:92px;
      height:92px;
      border-radius:50%;
      object-fit:cover;
      background:var(--accent-soft);
      border:2px solid var(--accent);
      flex-shrink:0;
    }

    .layout-b .avatar {
      width:70px;
      height:70px;
    }

    .stats {
      display:flex;
      justify-content:space-around;
      gap:8px;
      margin-top:12px;
      width:100%;
    }

    .stats strong {
      display:block;
      font-size:15px;
    }

    .stats small {
      font-size:11px;
    }

    .profile-tabs {
      display:flex;
      gap:7px;
      overflow-x:auto;
      padding:12px 0;
    }

    .video-grid {
      display:grid;
      grid-template-columns:repeat(3,1fr);
      gap:3px;
    }

    .video-tile {
      aspect-ratio:3/4;
      background:linear-gradient(145deg,#252530,var(--accent-soft));
      display:grid;
      place-items:center;
      color:#fff;
      font-size:25px;
    }

    .banner {
      height:155px;
      margin:-22px -16px 0;
      background-position:center;
      background-size:cover;
      -webkit-mask-image:linear-gradient(to bottom,#000 35%,transparent 100%);
      mask-image:linear-gradient(to bottom,#000 35%,transparent 100%);
    }

    .action {
      width:100%;
      border:0;
      border-radius:14px;
      padding:14px;
      background:var(--accent-soft);
      color:var(--text);
      font-weight:700;
    }

    .settings-overlay {
      position:fixed;
      inset:0;
      z-index:50;
      background:rgba(0,0,0,.72);
      display:flex;
      align-items:flex-end;
    }

    .settings-sheet {
      width:100%;
      max-height:88dvh;
      overflow:auto;
      background:var(--bg);
      border:1px solid var(--line);
      border-radius:24px 24px 0 0;
      padding:22px 18px calc(25px + env(safe-area-inset-bottom));
    }

    .settings-sheet h2 { margin-top:0; }

    .banner-preview {
      height:90px;
      border-radius:14px;
      background:#222 center/cover;
    }

    /* Полноценное стеклянное оформление */

    .glass-mode {
      background:
        radial-gradient(ellipse at top,rgba(130,110,180,.15),transparent 65%),
        var(--bg);
    }

    .glass-mode .topbar,
    .glass-mode .panel,
    .glass-mode .settings-sheet,
    .glass-mode .banner-preview {
      background:rgba(35,32,43,.48);
      backdrop-filter:blur(22px);
      -webkit-backdrop-filter:blur(22px);
      border:1px solid rgba(255,255,255,.13);
      box-shadow:0 8px 30px rgba(0,0,0,.12);
    }

    .glass-mode .choice {
      background:rgba(255,255,255,.09);
      backdrop-filter:blur(12px);
      -webkit-backdrop-filter:blur(12px);
      border-color:rgba(255,255,255,.15);
    }

    .glass-mode .action {
      background:rgba(255,255,255,.12);
      backdrop-filter:blur(12px);
      -webkit-backdrop-filter:blur(12px);
      border:1px solid rgba(255,255,255,.15);
    }

    .glass-mode .avatar {
      background:rgba(255,255,255,.08);
      border-color:rgba(255,255,255,.35);
      backdrop-filter:blur(12px);
    }

    .glass-mode .video-tile {
      border:1px solid rgba(255,255,255,.1);
    }

    .glass-mode .settings-sheet {
      background:rgba(20,19,27,.88);
    }

    .glass-mode .bottom-nav {
      backdrop-filter:blur(24px);
      -webkit-backdrop-filter:blur(24px);
    }
  `;

  document.head.appendChild(extraStyles);

  function renderHome() {
    screen.innerHTML = `
      <h1 class="page-title">Для тебя</h1>
      <div class="panel" style="min-height:55vh;display:grid;place-items:center;text-align:center">
        <div>
          <div style="font-size:48px">▶</div>
          <h2>Твоя лента рекомендаций</h2>
          <p class="muted">Здесь будут видео и публикации</p>
          <p class="muted" style="font-size:12px">Пока это демонстрационный экран</p>
        </div>
      </div>`;
  }

  function renderNotifications() {
    screen.innerHTML = `
      <h1 class="page-title">Уведомления</h1>
      ${["Понравилось ваше видео","Новый комментарий","Ваш репост понравился","Новый подписчик"].map((item,i)=>`
        <div class="panel">
          <div style="display:flex;gap:13px;align-items:center">
            <div style="font-size:25px">${["♡","💬","↗","＋"][i]}</div>
            <div>
              <strong>${item}</strong>
              <div class="muted" style="font-size:13px">Пример уведомления</div>
            </div>
          </div>
        </div>`).join("")}`;
  }

  function renderChats() {
    screen.innerHTML = `
      <h1 class="page-title">Чаты</h1>
      <div class="panel">
        <p style="font-size:17px">💬 Здесь будут личные переписки</p>
        <p class="muted">Пока чаты демонстрационные.</p>
      </div>`;
  }

  function renderProfile() {
    const isB = settings.profile === "B";
    const tabs = ["Публикации","Репосты","Избранное","Скрытые"];

    screen.innerHTML = `
      ${bannerURL ? `<div class="banner" style="background-image:url('${bannerURL}')"></div>` : ""}
      <div class="profile-head ${isB ? "layout-b" : ""}">
        <div>
          <div style="font-size:12px;color:var(--muted)">ПРОФИЛЬ</div>
          <h2 style="margin:8px 0">Мой профиль</h2>
          <p class="muted">@shkedtok</p>
        </div>

        <div class="avatar" aria-label="Место для фотографии профиля"></div>

        <div class="stats">
          <div><strong>12</strong><small class="muted">Подписки</small></div>
          <div><strong>128</strong><small class="muted">Подписчики</small></div>
          <div><strong>1,2K</strong><small class="muted">Лайки</small></div>
        </div>
      </div>

      <div class="profile-tabs">
        ${tabs.map(t=>`<button class="choice ${profileTab===t?"selected":""}" data-profile-tab="${t}">${t}</button>`).join("")}
      </div>

      <div class="video-grid">
        ${Array.from({length:9},()=>`<div class="video-tile">▶</div>`).join("")}
      </div>

      <p class="muted" style="font-size:12px;text-align:center">Демонстрационные публикации</p>`;

    screen.querySelectorAll("[data-profile-tab]").forEach(button => {
      button.addEventListener("click", () => {
        profileTab = button.dataset.profileTab;
        renderProfile();
      });
    });
  }

  function renderPage(page) {
    document.querySelectorAll(".nav-item").forEach(button => {
      button.classList.toggle("active", button.dataset.page === page);
    });

    if (page === "home") renderHome();
    if (page === "notifications") renderNotifications();
    if (page === "chats") renderChats();
    if (page === "profile") renderProfile();
  }

  function openSettings() {
    if ($("#settings-overlay")) return;

    const overlay = document.createElement("div");
    overlay.className = "settings-overlay";
    overlay.id = "settings-overlay";

    overlay.innerHTML = `
      <section class="settings-sheet">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <h2>Настройки ShkedTok</h2>
          <button class="choice" id="close-settings">✕</button>
        </div>

        <h3>Вид профиля</h3>
        <div class="setting-row">
          <span>Расположение элементов</span>
          <div>
            <button class="choice ${settings.profile==="A"?"selected":""}" data-profile="A">A</button>
            <button class="choice ${settings.profile==="B"?"selected":""}" data-profile="B">B</button>
          </div>
        </div>

        <h3>Фото-баннер профиля</h3>
        <div class="panel">
          <div class="banner-preview" id="banner-preview"
            style="${bannerURL?`background-image:url('${bannerURL}')`:""}"></div>
          <input id="banner-file" type="file" accept="image/*"
            style="width:100%;margin:14px 0;color:var(--text)">
          <button class="action" id="remove-banner">Удалить баннер</button>
        </div>

        <h3>Нижняя панель</h3>
        <div class="setting-row">
          <span>Стиль панели</span>
          <div>
            <button class="choice ${settings.nav==="dark"?"selected":""}" data-nav="dark">Тёмная</button>
            <button class="choice ${settings.nav==="glass"?"selected":""}" data-nav="glass">Стекло</button>
          </div>
        </div>

        <h3>Цветовая схема</h3>
        <div class="setting-row">
          <span>Цвет акцентов</span>
          <div>
            <button class="choice ${settings.theme==="blue"?"selected":""}" data-theme="blue">Голубой</button>
            <button class="choice ${settings.theme==="pink"?"selected":""}" data-theme="pink">Розовый</button>
            <button class="choice ${settings.theme==="green"?"selected":""}" data-theme="green">Зелёный</button>
          </div>
        </div>

        <h3>Оформление</h3>
        <div class="setting-row">
          <span>Стиль интерфейса</span>
          <div>
            <button class="choice ${settings.appearance==="original"?"selected":""}" data-appearance="original">Оригинальное</button>
            <button class="choice ${settings.appearance==="glass"?"selected":""}" data-appearance="glass">Стеклянное</button>
          </div>
        </div>

        <p class="muted" style="font-size:12px">Настройки сохраняются на этом устройстве.</p>
      </section>`;

    document.body.appendChild(overlay);

    $("#close-settings").onclick = () => overlay.remove();

    overlay.addEventListener("click", e => {
      if (e.target === overlay) overlay.remove();
    });

    overlay.querySelectorAll("[data-profile]").forEach(b => {
      b.onclick = () => {
        settings.profile = b.dataset.profile;
        saveSettings();
        openSettingsRefresh();
      };
    });

    overlay.querySelectorAll("[data-nav]").forEach(b => {
      b.onclick = () => {
        settings.nav = b.dataset.nav;
        saveSettings();
        openSettingsRefresh();
      };
    });

    overlay.querySelectorAll("[data-theme]").forEach(b => {
      b.onclick = () => {
        settings.theme = b.dataset.theme;
        saveSettings();
        openSettingsRefresh();
      };
    });

    overlay.querySelectorAll("[data-appearance]").forEach(b => {
      b.onclick = () => {
        settings.appearance = b.dataset.appearance;
        saveSettings();
        openSettingsRefresh();
      };
    });

    $("#banner-file").onchange = e => {
      const file = e.target.files[0];
      if (!file) return;

      if (!file.type.startsWith("image/")) {
        alert("Выбери изображение.");
        return;
      }

      if (file.size > 4 * 1024 * 1024) {
        alert("Пока выбери фото размером до 4 МБ.");
        return;
      }

      const reader = new FileReader();

      reader.onload = () => {
        bannerURL = reader.result;
        localStorage.setItem("shked-banner", bannerURL);
        $("#banner-preview").style.backgroundImage = `url("${bannerURL}")`;
      };

      reader.readAsDataURL(file);
    };

    $("#remove-banner").onclick = () => {
      bannerURL = "";
      localStorage.removeItem("shked-banner");
      $("#banner-preview").style.backgroundImage = "";
    };
  }

  function openSettingsRefresh() {
    $("#settings-overlay")?.remove();
    openSettings();
  }

  document.querySelectorAll(".nav-item").forEach(button => {
    button.addEventListener("click", () => renderPage(button.dataset.page));
  });

  $("#open-settings")?.addEventListener("click", openSettings);

  bannerURL = localStorage.getItem("shked-banner") || "";

  applySettings();
  renderPage("home");
})();

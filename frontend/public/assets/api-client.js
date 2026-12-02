/*
 * Minna no Nihongo Study Hub
 * Frontend API integration
 *
 * Features:
 * - Authentication screen before opening the application
 * - Register and sign in
 * - Account dropdown in the application header
 * - Responsive dropdown positioning
 * - Sign out
 * - Save and view study progress
 * - MongoDB integration through the Express API
 */

(() => {
  "use strict";

  // Use the same hostname as the frontend.
  // Example frontend: http://127.0.0.1:5500
  // API:              http://127.0.0.1:5000/api

  const API_BASE =
    window.STUDY_API_BASE ||
    `${window.location.protocol}//${window.location.hostname}:5000/api`;

  let token = localStorage.getItem("studyHubToken") || "";
  let currentUser = null;

  /* --------------------------------------------------
     API REQUEST
  -------------------------------------------------- */

  async function request(path, options = {}) {
    const headers = {
      ...(options.headers || {})
    };

    if (options.body && !headers["Content-Type"]) {
      headers["Content-Type"] = "application/json";
    }

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    let response;

    try {
      response = await fetch(`${API_BASE}${path}`, {
        ...options,
        headers
      });
    } catch (error) {
      throw new Error(
        `Cannot connect to backend. Start the API server at ${API_BASE}`
      );
    }

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        result.message ||
        result.error ||
        `Request failed (${response.status})`
      );
    }

    return result;
  }

  /* --------------------------------------------------
     API METHODS
  -------------------------------------------------- */

  const api = {
    health() {
      return request("/health");
    },

    register(payload) {
      return request("/auth/register", {
        method: "POST",
        body: JSON.stringify(payload)
      });
    },

    login(payload) {
      return request("/auth/login", {
        method: "POST",
        body: JSON.stringify(payload)
      });
    },

    me() {
      return request("/auth/me");
    },

    content(level, category, params = "") {
      return request(
        `/content/${level}/${category}` +
        (params ? `?${params}` : "")
      );
    },

    getProgress() {
      return request("/progress");
    },

    saveProgress(payload) {
      return request("/progress", {
        method: "POST",
        body: JSON.stringify(payload)
      });
    },

    logout() {
      token = "";
      currentUser = null;

      localStorage.removeItem("studyHubToken");

      closeAccountMenu();
      lockApplication();

      showAuthScreen("login");
      showMessage("You have signed out.");

      updateAccountButton();
    }
  };

  // Make API methods available to the original application.
  window.studyApi = api;

  /* --------------------------------------------------
     CSS
  -------------------------------------------------- */

  const style = document.createElement("style");

  style.textContent = `
    /* Lock the study application until authentication */

    body.study-auth-locked > *:not(#study-auth-screen) {
      visibility: hidden !important;
    }

    #study-auth-screen {
      position: fixed;
      inset: 0;
      z-index: 999999;

      display: flex;
      align-items: center;
      justify-content: center;

      padding: 20px;

      background:
        linear-gradient(
          135deg,
          #eff6ff,
          #f8fafc,
          #e0e7ff
        );

      font-family: system-ui, sans-serif;
      color: #0f172a;
    }

    #study-auth-screen * {
      box-sizing: border-box;
    }

    #study-auth-card {
      width: 100%;
      max-width: 430px;

      padding: 30px;

      background: white;
      border: 1px solid #dbeafe;
      border-radius: 18px;

      box-shadow:
        0 20px 60px rgba(15, 23, 42, 0.12);
    }

    #study-auth-card h1 {
      margin: 0 0 8px;
      font-size: 25px;
      color: #1e3a8a;
    }

    #study-auth-card .auth-subtitle {
      margin-bottom: 22px;
      color: #64748b;
      font-size: 14px;
    }

    #study-auth-card form {
      display: grid;
      gap: 12px;
    }

    #study-auth-card input {
      width: 100%;
      padding: 13px;

      border: 1px solid #cbd5e1;
      border-radius: 9px;

      font-size: 15px;
      background: white;
      color: #0f172a;
    }

    #study-auth-card input:focus {
      outline: none;
      border-color: #2563eb;
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
    }

    #study-auth-card button {
      padding: 12px;

      border: none;
      border-radius: 9px;

      background: #1e3a8a;
      color: white;

      font-weight: 700;
      font-size: 14px;

      cursor: pointer;
    }

    #study-auth-card button:hover {
      background: #1d4ed8;
    }

    #study-auth-card button.auth-secondary {
      background: #e2e8f0;
      color: #0f172a;
    }

    #study-auth-card button.auth-secondary:hover {
      background: #cbd5e1;
    }

    #study-auth-card .auth-switch {
      margin-top: 16px;
      text-align: center;
      font-size: 14px;
      color: #64748b;
    }

    #study-auth-card .auth-switch button {
      padding: 0;
      background: transparent;
      color: #1d4ed8;
      font-size: 14px;
    }

    #study-auth-message {
      margin-top: 12px;
      min-height: 20px;
      font-size: 13px;
      color: #475569;
      overflow-wrap: anywhere;
    }

    #study-auth-message.error {
      color: #dc2626;
    }

    #study-auth-message.success {
      color: #15803d;
    }

    /* Account tab */

    #study-account-tab {
      position: relative;
      display: inline-flex;
      align-items: center;
      margin-left: 10px;
      z-index: 10000;
    }

    #study-account-button {
      display: inline-flex;
      align-items: center;
      gap: 7px;

      padding: 10px 14px;

      background: #1e3a8a;
      color: white;

      border: none;
      border-radius: 9px;

      font-size: 14px;
      font-weight: 700;

      cursor: pointer;
    }

    #study-account-button:hover {
      background: #1d4ed8;
    }

    /* Account dropdown */

    #study-account-menu {
      position: fixed !important;

      top: 0;
      left: 0;
      right: auto;
      bottom: auto;

      width: 290px;
      max-width: calc(100vw - 20px);

      max-height: calc(100vh - 20px);
      overflow-y: auto;

      box-sizing: border-box;

      padding: 15px;

      background: white;
      border: 1px solid #cbd5e1;
      border-radius: 13px;

      box-shadow:
        0 12px 35px rgba(15, 23, 42, 0.16);

      display: none;

      z-index: 1000000;

      font-family: system-ui, sans-serif;
      color: #0f172a;
    }

    #study-account-menu.open {
      display: block;
    }

    #study-account-menu .account-name {
      font-size: 15px;
      font-weight: 700;
      margin-bottom: 3px;
    }

    #study-account-menu .account-email {
      font-size: 12px;
      color: #64748b;
      overflow-wrap: anywhere;
      margin-bottom: 12px;
    }

    #study-account-menu .account-status {
      font-size: 12px;
      color: #475569;
      min-height: 18px;
      margin: 8px 0;
      overflow-wrap: anywhere;
    }

    #study-account-menu label {
      display: block;
      margin: 12px 0 6px;
      font-size: 13px;
      font-weight: 600;
    }

    #study-account-menu select {
      width: 100%;
      padding: 9px;

      border: 1px solid #cbd5e1;
      border-radius: 8px;

      background: white;
      color: #0f172a;
    }

    #study-account-menu button {
      width: 100%;
      padding: 10px;
      margin-top: 7px;

      border: none;
      border-radius: 8px;

      background: #1e3a8a;
      color: white;

      font-weight: 600;
      cursor: pointer;
    }

    #study-account-menu button:hover {
      background: #1d4ed8;
    }

    #study-account-menu button.account-secondary {
      background: #e2e8f0;
      color: #0f172a;
    }

    #study-account-menu button.account-secondary:hover {
      background: #cbd5e1;
    }

    /* Tablet responsive */

    @media (max-width: 768px) {
      #study-account-tab {
        margin-left: 8px;
      }

      #study-account-button {
        max-width: 100%;
        font-size: 13px;
        padding: 9px 12px;

        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      #study-auth-card {
        padding: 22px;
      }
    }

    /* Mobile responsive */

    @media (max-width: 480px) {
      #study-account-button {
        font-size: 12px;
        padding: 8px 10px;
      }

      #study-auth-card {
        padding: 18px;
      }

      #study-auth-card h1 {
        font-size: 21px;
      }
    }
  `;

  document.head.appendChild(style);

  /* --------------------------------------------------
     AUTHENTICATION SCREEN
  -------------------------------------------------- */

  const authScreen = document.createElement("div");
  authScreen.id = "study-auth-screen";

  authScreen.innerHTML = `
    <div id="study-auth-card">
      <h1>日本語 Study Hub</h1>

      <div class="auth-subtitle">
        Minna no Nihongo · JLPT N5 & N4
      </div>

      <div id="study-auth-form-container"></div>

      <div id="study-auth-message"></div>
    </div>
  `;

  document.body.appendChild(authScreen);

  const authContainer =
    document.getElementById("study-auth-form-container");

  const authMessageElement =
    document.getElementById("study-auth-message");

  function showMessage(message, type = "") {
    authMessageElement.textContent = message;
    authMessageElement.className = type;
  }

  function showAuthScreen(mode = "login") {
    authScreen.style.display = "flex";

    if (mode === "register") {
      renderRegisterForm();
    } else {
      renderLoginForm();
    }
  }

  function lockApplication() {
    document.body.classList.add("study-auth-locked");
  }

  function unlockApplication() {
    document.body.classList.remove("study-auth-locked");
    authScreen.style.display = "none";
  }

  /* --------------------------------------------------
     LOGIN FORM
  -------------------------------------------------- */

  function renderLoginForm() {
    authContainer.innerHTML = `
      <form id="study-login-form">
        <input
          type="email"
          name="email"
          placeholder="Email address"
          autocomplete="email"
          required
        >

        <input
          type="password"
          name="password"
          placeholder="Password"
          autocomplete="current-password"
          required
        >

        <button type="submit">
          Sign in
        </button>
      </form>

      <div class="auth-switch">
        Don't have an account?
        <button type="button" id="study-show-register">
          Create account
        </button>
      </div>
    `;

    document
      .getElementById("study-login-form")
      .addEventListener("submit", async event => {
        event.preventDefault();

        const form = new FormData(event.currentTarget);

        const email = form.get("email").trim();
        const password = form.get("password");

        showMessage("Signing in...");

        try {
          const result = await api.login({
            email,
            password
          });

          establishSession(result);

          showMessage("Login successful.", "success");
        } catch (error) {
          showMessage(error.message, "error");
        }
      });

    document
      .getElementById("study-show-register")
      .addEventListener("click", renderRegisterForm);
  }

  /* --------------------------------------------------
     REGISTRATION FORM
  -------------------------------------------------- */

  function renderRegisterForm() {
    authContainer.innerHTML = `
      <form id="study-register-form">
        <input
          type="text"
          name="name"
          placeholder="Your name"
          autocomplete="name"
          required
        >

        <input
          type="email"
          name="email"
          placeholder="Email address"
          autocomplete="email"
          required
        >

        <input
          type="password"
          name="password"
          placeholder="Password (minimum 8 characters)"
          autocomplete="new-password"
          minlength="8"
          required
        >

        <button type="submit">
          Create account
        </button>
      </form>

      <div class="auth-switch">
        Already have an account?
        <button type="button" id="study-show-login">
          Sign in
        </button>
      </div>
    `;

    document
      .getElementById("study-register-form")
      .addEventListener("submit", async event => {
        event.preventDefault();

        const form = new FormData(event.currentTarget);

        const name = form.get("name").trim();
        const email = form.get("email").trim();
        const password = form.get("password");

        showMessage("Creating your account...");

        try {
          const result = await api.register({
            name,
            email,
            password
          });

          establishSession(result);

          showMessage("Account created successfully.", "success");
        } catch (error) {
          showMessage(error.message, "error");
        }
      });

    document
      .getElementById("study-show-login")
      .addEventListener("click", renderLoginForm);
  }

  /* --------------------------------------------------
     ACCOUNT TAB IN HEADER
  -------------------------------------------------- */

  const accountTab = document.createElement("div");
  accountTab.id = "study-account-tab";

  accountTab.innerHTML = `
    <button
      type="button"
      id="study-account-button"
      class="no-print"
    >
      👤 Account
    </button>

    <div id="study-account-menu">
      <div class="account-name" id="study-account-name"></div>

      <div class="account-email" id="study-account-email"></div>

      <hr>

      <label for="study-progress-section">
        Current study section
      </label>

      <select id="study-progress-section"></select>

      <button id="study-save-progress">
        Save progress
      </button>

      <button
        id="study-mark-complete"
        class="account-secondary"
      >
        Mark complete
      </button>

      <button
        id="study-view-progress"
        class="account-secondary"
      >
        View saved progress
      </button>

      <div
        id="study-account-status"
        class="account-status"
      ></div>

      <hr>

      <button
        id="study-account-signout"
        class="account-secondary"
      >
        Sign out
      </button>
    </div>
  `;

  // Put the Account tab in the existing application header.
  const headerActions =
    document.querySelector(".header-top") ||
    document.querySelector(".header-inner") ||
    document.querySelector(".site-header");

  if (headerActions) {
    const printButton = document.getElementById("btn-print");

    if (printButton && printButton.parentElement === headerActions) {
      headerActions.insertBefore(accountTab, printButton);
    } else {
      headerActions.appendChild(accountTab);
    }
  } else {
    document.body.appendChild(accountTab);
  }

  const accountButton =
    document.getElementById("study-account-button");

  const accountMenu =
    document.getElementById("study-account-menu");

  /*
   * Move dropdown directly under body.
   * This prevents header/container overflow
   * from clipping the dropdown.
   */
  document.body.appendChild(accountMenu);

  function closeAccountMenu() {
    accountMenu.classList.remove("open");
  }

  /*
   * Keep the dropdown inside the browser viewport.
   */
  function positionAccountMenu() {
    if (
      !accountButton ||
      !accountMenu ||
      !accountMenu.classList.contains("open")
    ) {
      return;
    }

    const buttonRect =
      accountButton.getBoundingClientRect();

    const viewportWidth =
      document.documentElement.clientWidth;

    const viewportHeight =
      window.innerHeight;

    const margin = 10;

    const menuWidth = Math.min(
      290,
      viewportWidth - margin * 2
    );

    accountMenu.style.width = `${menuWidth}px`;

    accountMenu.style.maxWidth =
      `calc(100vw - ${margin * 2}px)`;

    accountMenu.style.maxHeight =
      `${Math.max(140, viewportHeight - margin * 2)}px`;

    // Measure dropdown after opening.
    const menuRect =
      accountMenu.getBoundingClientRect();

    const menuHeight = Math.min(
      menuRect.height,
      viewportHeight - margin * 2
    );

    // Horizontal positioning.
    let left = buttonRect.right - menuWidth;

    left = Math.max(
      margin,
      Math.min(
        left,
        viewportWidth - menuWidth - margin
      )
    );

    // Vertical positioning.
    let top = buttonRect.bottom + 8;

    // If there is no space below, open above.
    if (top + menuHeight > viewportHeight - margin) {
      top = buttonRect.top - menuHeight - 8;
    }

    // Keep dropdown inside the viewport.
    top = Math.max(
      margin,
      Math.min(
        top,
        viewportHeight - menuHeight - margin
      )
    );

    accountMenu.style.left = `${left}px`;
    accountMenu.style.top = `${top}px`;

    accountMenu.style.right = "auto";
    accountMenu.style.bottom = "auto";
  }

  /*
   * Account button click.
   */
  accountButton.addEventListener("click", event => {
    event.stopPropagation();

    const willOpen =
      !accountMenu.classList.contains("open");

    accountMenu.classList.toggle("open", willOpen);

    if (willOpen) {
      positionAccountMenu();
    }
  });

  /*
   * Clicking inside the dropdown
   * should not close it.
   */
  accountMenu.addEventListener("click", event => {
    event.stopPropagation();
  });

  /*
   * Close dropdown when clicking outside.
   */
  document.addEventListener("click", closeAccountMenu);

  /*
   * Reposition dropdown on resize.
   */
  window.addEventListener("resize", positionAccountMenu);

  /*
   * Reposition dropdown while scrolling.
   */
  window.addEventListener(
    "scroll",
    positionAccountMenu,
    true
  );

  function updateAccountButton() {
    if (currentUser) {
      const displayName =
        currentUser.name ||
        currentUser.email ||
        "Account";

      accountButton.textContent =
        `👤 ${displayName}`;

      accountButton.style.display =
        "inline-flex";

      document.getElementById("study-account-name")
        .textContent = displayName;

      document.getElementById("study-account-email")
        .textContent = currentUser.email || "";
    } else {
      accountButton.textContent = "👤 Account";
      accountButton.style.display = "none";
    }
  }

  /* --------------------------------------------------
     STUDY SECTION SELECT
  -------------------------------------------------- */

  const progressSelect =
    document.getElementById("study-progress-section");

  const studySections = [
    ...document.querySelectorAll(".tab-btn[data-tab]")
  ];

  studySections.forEach(button => {
    const option = document.createElement("option");

    option.value = button.dataset.tab;
    option.textContent = button.textContent.trim();

    progressSelect.appendChild(option);
  });

  studySections.forEach(button => {
    button.addEventListener("click", () => {
      progressSelect.value = button.dataset.tab;
    });
  });

  function getLevel(section) {
    return section.startsWith("n4-") ? "N4" : "N5";
  }

  function accountStatus(message) {
    document.getElementById("study-account-status")
      .textContent = message;
  }

  /* --------------------------------------------------
     SAVE PROGRESS
  -------------------------------------------------- */

  async function saveProgress(progressStatus) {
    const section = progressSelect.value;

    if (!section) {
      accountStatus("Please select a study section.");
      return;
    }

    try {
      const result = await api.saveProgress({
        level: getLevel(section),
        section,
        status: progressStatus,
        durationSeconds: 0
      });

      accountStatus(
        result.message || "Progress saved to database."
      );
    } catch (error) {
      accountStatus(error.message);
    }
  }

  document
    .getElementById("study-save-progress")
    .addEventListener("click", () => {
      saveProgress("started");
    });

  document
    .getElementById("study-mark-complete")
    .addEventListener("click", () => {
      saveProgress("completed");
    });

  /* --------------------------------------------------
     VIEW SAVED PROGRESS
  -------------------------------------------------- */

  document
    .getElementById("study-view-progress")
    .addEventListener("click", async () => {
      try {
        const result = await api.getProgress();
        const progress = result.progress || [];

        if (!progress.length) {
          accountStatus("No saved progress found.");
          return;
        }

        const summary = progress
          .slice(0, 5)
          .map(item => item.section)
          .join(", ");

        accountStatus(
          `${progress.length} saved section(s): ${summary}`
        );
      } catch (error) {
        accountStatus(error.message);
      }
    });

  /* --------------------------------------------------
     SESSION
  -------------------------------------------------- */

  function establishSession(result) {
    token = result.token || "";
    currentUser = result.user || null;

    if (token) {
      localStorage.setItem("studyHubToken", token);
    }

    updateAccountButton();
    unlockApplication();
  }

  document
    .getElementById("study-account-signout")
    .addEventListener("click", () => {
      api.logout();
    });

  /* --------------------------------------------------
     INITIALIZATION
  -------------------------------------------------- */

  async function initialize() {
    // Authentication is required before the study content opens.
    lockApplication();
    showAuthScreen("login");

    try {
      const health = await api.health();

      showMessage(
        `${health.service || "Study Hub API"} connected.`
      );
    } catch (error) {
      showMessage(
        "Backend is offline. Start the Node.js server on port 5000.",
        "error"
      );
    }

    // If a previous session exists, validate it with the API.
    if (token) {
      try {
        const result = await api.me();

        currentUser = result.user || result;

        updateAccountButton();
        unlockApplication();
      } catch (error) {
        token = "";
        currentUser = null;

        localStorage.removeItem("studyHubToken");

        showAuthScreen("login");
      }
    }
  }

  initialize();
})();
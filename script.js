(() => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const escapeHtml = (value = "") => String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

  const state = {
    filter: "all",
    search: "",
    lastModalClose: 0
  };

  const categories = {
    all: "ทั้งหมด",
    enterprise: "Enterprise",
    platform: "Platform / Auth",
    operations: "Operations",
    commerce: "Commerce",
    agriculture: "Agriculture",
    sustainability: "Sustainability",
    finance: "Finance"
  };

  const rolePhrases = [
    "Laravel + React Specialist",
    "Enterprise System Builder",
    "SSO & Permission Architect",
    "Dashboard & Workflow Designer"
  ];

  function initTheme() {
    const saved = localStorage.getItem("portfolio-theme");
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    document.body.classList.toggle("light", saved ? saved === "light" : prefersLight);

    $("[data-theme-toggle]")?.addEventListener("click", () => {
      const isLight = document.body.classList.toggle("light");
      localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
    });
  }

  function initHeader() {
    const header = $("[data-header]");
    const menuButton = $("[data-menu-toggle]");
    const mobileNav = $("[data-mobile-nav]");

    const update = () => header?.classList.toggle("scrolled", window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });

    menuButton?.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
    });

    $$("a", mobileNav).forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("open");
        menuButton?.setAttribute("aria-expanded", "false");
      });
    });
  }

  function renderStats() {
    const target = $("[data-stats]");
    if (!target) return;

    target.innerHTML = PROFILE.stats.map((stat) => `
      <div class="stat-card">
        <div class="stat-value">
          <span data-count="${stat.value}">0</span><span>${escapeHtml(stat.suffix)}</span>
        </div>
        <div class="stat-label">${escapeHtml(stat.label)}</div>
      </div>
    `).join("");
  }

  function animateCounters() {
    const counters = $$('[data-count]');
    if (!counters.length) return;

    const run = (el) => {
      const end = Number(el.dataset.count || 0);
      const duration = 1000;
      const startTime = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(end * eased));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        run(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.4 });

    counters.forEach((counter) => observer.observe(counter));
  }

  function renderProfile() {
    $("[data-profile-bio]").textContent = PROFILE.bio;
    $("[data-profile-mission]").textContent = PROFILE.mission;
    const highlights = $("[data-highlights]");
    if (highlights) {
      highlights.innerHTML = PROFILE.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    }
    const education = $("[data-education]");
    if (education) {
      education.innerHTML = PROFILE.education.map((item) => `
        <div class="education-item">
          <strong>${escapeHtml(item.level)}</strong>
          <span>${escapeHtml(item.school)}</span>
        </div>
      `).join("");
    }
  }

  function renderFilters() {
    const target = $("[data-filters]");
    if (!target) return;

    const used = new Set(PROJECTS.map((project) => project.category));
    const keys = ["all", ...Object.keys(categories).filter((key) => key !== "all" && used.has(key))];

    target.innerHTML = keys.map((key) => {
      const count = key === "all" ? PROJECTS.length : PROJECTS.filter((project) => project.category === key).length;
      return `<button class="filter-button${state.filter === key ? " active" : ""}" type="button" data-filter="${key}">${categories[key]} <span aria-hidden="true">${count}</span></button>`;
    }).join("");

    $$("[data-filter]", target).forEach((button) => {
      button.addEventListener("click", () => {
        state.filter = button.dataset.filter;
        renderFilters();
        renderProjects();
      });
    });
  }

  function filteredProjects() {
    const query = state.search.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const categoryMatch = state.filter === "all" || project.category === state.filter;
      if (!categoryMatch) return false;
      if (!query) return true;
      const haystack = [
        project.title,
        project.shortTitle,
        project.subtitle,
        project.description,
        project.impact,
        ...(project.tech || []),
        ...(project.features || [])
      ].join(" ").toLowerCase();
      return haystack.includes(query);
    });
  }

  function mockInterface() {
    return `
      <div class="mock-interface" aria-hidden="true">
        <div class="mock-sidebar"><span></span><span></span><span></span><span></span></div>
        <div class="mock-main">
          <div class="mock-title"></div>
          <div class="mock-cards"><i></i><i></i><i></i><i></i></div>
          <div class="mock-row"><span></span><span></span></div>
        </div>
      </div>
    `;
  }

  function projectThumb(project, modal = false) {
    if (project.image) {
      return `<img src="${project.image}" alt="ภาพประกอบโปรเจกต์ ${escapeHtml(project.title)}" loading="${modal ? "eager" : "lazy"}">`;
    }
    return mockInterface();
  }

  function renderProjects() {
    const target = $("[data-projects]");
    const empty = $("[data-empty]");
    if (!target) return;

    const projects = filteredProjects();
    empty.hidden = projects.length !== 0;

    target.innerHTML = projects.map((project) => `
      <article class="project-card reveal visible" style="--project-accent:${project.accent}" data-project-id="${project.id}" tabindex="0" role="button" aria-label="ดูรายละเอียด ${escapeHtml(project.title)}">
        <div class="project-thumb">
          ${projectThumb(project)}
          <span class="project-badge">${escapeHtml(categories[project.category] || project.category)}</span>
        </div>
        <div class="project-body">
          <div class="project-meta"><span>${escapeHtml(project.year)}</span><span>•</span><span>${escapeHtml(project.status)}</span></div>
          <h3>${escapeHtml(project.title)}</h3>
          <p>${escapeHtml(project.subtitle)}</p>
          <div class="tech-row">${project.tech.slice(0, 4).map((tech) => `<span>${escapeHtml(tech)}</span>`).join("")}</div>
          <span class="project-link">ดูรายละเอียด</span>
        </div>
      </article>
    `).join("");

    $$("[data-project-id]", target).forEach((card) => {
      card.addEventListener("click", () => {
        if (Date.now() - state.lastModalClose < 250) return;
        openProject(card.dataset.projectId);
      });
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openProject(card.dataset.projectId);
        }
      });
    });
  }

  function openProject(projectId) {
    const project = PROJECTS.find((item) => item.id === projectId);
    const modal = $("[data-modal]");
    const content = $("[data-modal-content]");
    if (!project || !modal || !content) return;

    content.innerHTML = `
      <div class="modal-hero" style="--modal-accent:${project.accent}">
        ${projectThumb(project, true)}
      </div>
      <div class="modal-heading" style="--modal-accent:${project.accent}">
        <div class="project-meta"><span>${escapeHtml(project.year)}</span><span>•</span><span>${escapeHtml(project.status)}</span><span>•</span><span>${escapeHtml(categories[project.category] || project.category)}</span></div>
        <h2 id="modal-title">${escapeHtml(project.title)}</h2>
        <p>${escapeHtml(project.description)}</p>
      </div>
      <div class="modal-grid" style="--modal-accent:${project.accent}">
        <div class="modal-block">
          <h3>ฟีเจอร์และขอบเขตงาน</h3>
          <ul class="feature-list">
            ${project.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join("")}
          </ul>
        </div>
        <div>
          <div class="modal-block">
            <h3>เทคโนโลยี</h3>
            <div class="tech-row">${project.tech.map((tech) => `<span>${escapeHtml(tech)}</span>`).join("")}</div>
          </div>
          <div class="impact-box">
            <strong>ผลลัพธ์เชิงระบบ</strong>
            <p>${escapeHtml(project.impact)}</p>
          </div>
        </div>
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $(".modal-close", modal)?.focus();
  }

  function closeProject() {
    const modal = $("[data-modal]");
    if (!modal) return;
    state.lastModalClose = Date.now();
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function initModal() {
    $$('[data-modal-close]').forEach((element) => {
      element.addEventListener("click", (event) => {
        event.stopPropagation();
        closeProject();
      });
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeProject();
    });
  }

  function initSearch() {
    const input = $("[data-search]");
    if (!input) return;
    input.addEventListener("input", () => {
      state.search = input.value;
      renderProjects();
    });
  }

  function renderSkills() {
    const target = $("[data-skills]");
    if (!target) return;
    target.innerHTML = SKILLS.map((group, index) => `
      <article class="skill-card reveal" style="transition-delay:${index * 0.07}s">
        <h3>${escapeHtml(group.group)}</h3>
        <div class="skill-cloud">${group.items.map((skill) => `<span>${escapeHtml(skill)}</span>`).join("")}</div>
      </article>
    `).join("");
  }

  function renderTimeline() {
    const target = $("[data-timeline]");
    if (!target) return;
    target.innerHTML = TIMELINE.map((item, index) => `
      <div class="timeline-item reveal" style="transition-delay:${index * 0.08}s">
        <div class="timeline-dot">${String(index + 1).padStart(2, "0")}</div>
        <article class="timeline-card">
          <span>${escapeHtml(item.period)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.text)}</p>
        </article>
      </div>
    `).join("");
  }

  function renderContact() {
    const note = $("[data-contact-note]");
    if (note) note.textContent = CONTACT_NOTE;

    const contactList = $("[data-contact-list]");
    if (!contactList) return;

    const rows = [
      ["MAIL", "อีเมล", PROFILE.email],
      ["TEL", "โทรศัพท์", PROFILE.phone],
      ["GIT", "GitHub", PROFILE.githubLabel],
      ["LINE", "LINE ID", PROFILE.line],
      ["LOC", "ที่อยู่", PROFILE.address || PROFILE.location]
    ].filter((row) => row[2]);

    contactList.innerHTML = rows.map(([icon, label, value]) => `
      <div class="contact-item">
        <div class="contact-icon">${escapeHtml(icon)}</div>
        <div><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>
      </div>
    `).join("");

    const mailLink = $("[data-mail-link]");
    if (mailLink) mailLink.href = `mailto:${PROFILE.email}`;

    $("[data-copy-email]")?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        showToast("คัดลอกอีเมลแล้ว");
      } catch {
        showToast(`อีเมล: ${PROFILE.email}`);
      }
    });
  }

  function showToast(message) {
    const toast = $("[data-toast]");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function initReveal() {
    const elements = $$(".reveal");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

    elements.forEach((element) => observer.observe(element));
  }

  function initActiveNav() {
    const links = $$(".desktop-nav a");
    const sections = links
      .map((link) => ({ link, section: $(link.getAttribute("href")) }))
      .filter((item) => item.section);

    const update = () => {
      let active = sections[0];
      sections.forEach((item) => {
        if (item.section.getBoundingClientRect().top <= 130) active = item;
      });
      links.forEach((link) => link.classList.toggle("active", active?.link === link));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function initRotatingRole() {
    const target = $("#rotating-role");
    if (!target) return;
    let index = 0;
    setInterval(() => {
      index = (index + 1) % rolePhrases.length;
      target.animate([{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(-8px)" }], { duration: 180, fill: "forwards" }).onfinish = () => {
        target.textContent = rolePhrases[index];
        target.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 220, fill: "forwards" });
      };
    }, 3000);
  }

  function initPrint() {
    $("[data-print]")?.addEventListener("click", () => window.print());
  }

  function initMagneticButtons() {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    $$(".magnetic").forEach((button) => {
      button.addEventListener("mousemove", (event) => {
        const rect = button.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * 0.12;
        const y = (event.clientY - rect.top - rect.height / 2) * 0.16;
        button.style.transform = `translate(${x}px, ${y}px)`;
      });
      button.addEventListener("mouseleave", () => {
        button.style.transform = "";
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initHeader();
    renderStats();
    renderProfile();
    renderFilters();
    renderProjects();
    renderSkills();
    renderTimeline();
    renderContact();
    initSearch();
    initModal();
    initReveal();
    initActiveNav();
    initRotatingRole();
    initPrint();
    initMagneticButtons();
    animateCounters();
  });
})();

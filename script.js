(() => {
  "use strict";

  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("primaryNav");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Header and mobile menu ---------- */

  const closeMenu = () => {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Открыть меню");
    document.body.classList.remove("menu-open");
  };

  const openMenu = () => {
    nav.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Закрыть меню");
    document.body.classList.add("menu-open");
  };

  menuToggle.addEventListener("click", () => {
    if (menuToggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navLinks.forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("click", (event) => {
    if (
      menuToggle.getAttribute("aria-expanded") === "true" &&
      !nav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      menuToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) closeMenu();
  });

  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 16);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ---------- Active navigation link ---------- */

  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.id;
          navLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === `#${activeId}`;
            link.classList.toggle("is-active", isActive);
            if (isActive) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  /* ---------- Scroll reveal ---------- */

  const revealItems = [...document.querySelectorAll(".reveal")];

  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* ---------- Project dialog ---------- */

  const projects = {
    nova: {
      eyebrow: "Fintech · 2025",
      title: "Nova Finance",
      description:
        "Личный кабинет для управления финансами, который превращает разрозненные счета и платежи в понятную ежедневную картину. Главная задача — снизить тревогу при работе с деньгами и сделать аналитику полезной, а не декоративной.",
      facts: [
        ["Роль", "Дизайн + frontend"],
        ["Срок", "8 недель"],
        ["Состав", "Dashboard, 18 экранов"],
      ],
      result:
        "Время до первого полезного действия сократилось на 38%, а доля пользователей, возвращающихся в сервис каждую неделю, выросла до 64%.",
    },
    terra: {
      eyebrow: "Eco travel · 2024",
      title: "Terra",
      description:
        "Мобильный сервис для осознанных путешествий. Помогает выбирать маршруты с низким углеродным следом, находить локальные эко-инициативы и видеть реальное влияние каждой поездки.",
      facts: [
        ["Роль", "Product design"],
        ["Срок", "6 недель"],
        ["Состав", "iOS-приложение, 24 экрана"],
      ],
      result:
        "Концепт вошёл в шорт-лист студенческого конкурса digital-проектов, а показатель завершения онбординга в тестах составил 87%.",
    },
    cadence: {
      eyebrow: "SaaS · 2023",
      title: "Cadence",
      description:
        "Рабочее пространство для продуктовых команд, где задачи, релизы и знания живут вместе. Вместо очередной доски — спокойная система с понятными статусами и общим контекстом.",
      facts: [
        ["Роль", "UX/UI + вёрстка"],
        ["Срок", "10 недель"],
        ["Состав", "Web app, UI kit"],
      ],
      result:
        "Внутренние тесты показали сокращение времени на подготовку релиза на 27% и заметно меньше переключений между инструментами.",
    },
  };

  const dialog = document.getElementById("projectDialog");
  const dialogTitle = document.getElementById("dialogTitle");
  const dialogEyebrow = document.getElementById("dialogEyebrow");
  const dialogDescription = document.getElementById("dialogDescription");
  const dialogFacts = document.getElementById("dialogFacts");
  const dialogResult = document.getElementById("dialogResult");
  const dialogClose = document.getElementById("dialogClose");
  const dialogCta = document.getElementById("dialogCta");

  const fillDialog = (project) => {
    dialogEyebrow.textContent = project.eyebrow;
    dialogTitle.textContent = project.title;
    dialogDescription.textContent = project.description;
    dialogResult.textContent = project.result;

    dialogFacts.replaceChildren();
    project.facts.forEach(([label, value]) => {
      const fact = document.createElement("div");
      const factLabel = document.createElement("span");
      const factValue = document.createElement("strong");

      fact.className = "dialog-fact";
      factLabel.textContent = label;
      factValue.textContent = value;
      fact.append(factLabel, factValue);
      dialogFacts.append(fact);
    });
  };

  const openProject = (projectId) => {
    const project = projects[projectId];
    if (!project || !dialog) return;

    fillDialog(project);

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
      syncDialogLock();
    }
  };

  document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => openProject(button.dataset.project));
  });

  const closeDialog = () => {
    if (!dialog.open) return;
    dialog.close();
    syncDialogLock();
  };

  dialogClose.addEventListener("click", closeDialog);

  dialogCta.addEventListener("click", () => {
    closeDialog();
  });

  dialog.addEventListener("close", () => {
    syncDialogLock();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;

    const rect = dialog.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (clickedOutside) closeDialog();
  });

  /* ---------- Consultation dialog ---------- */

  const consultDialog = document.getElementById("consultationDialog");
  const consultForm = document.getElementById("consultForm");
  const consultSuccess = document.getElementById("consultSuccess");
  const consultClose = document.getElementById("consultClose");
  const consultDone = document.getElementById("consultDone");
  const consultDate = document.getElementById("consultDate");
  const consultName = document.getElementById("consultName");
  const consultError = document.getElementById("consultError");

  const syncDialogLock = () => {
    const hasOpenDialog = Boolean(
      (dialog && dialog.open) || (consultDialog && consultDialog.open)
    );
    document.body.classList.toggle("modal-open", hasOpenDialog);
  };

  const todayValue = () => {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  };

  const resetConsultation = () => {
    consultForm.reset();
    consultForm.hidden = false;
    consultSuccess.hidden = true;
    consultError.hidden = true;
    consultError.textContent = "Заполните обязательные поля.";
    consultDate.min = todayValue();
  };

  const openConsultation = () => {
    if (!consultDialog) return;

    if (dialog.open) dialog.close();
    closeMenu();

    resetConsultation();

    if (typeof consultDialog.showModal === "function") {
      if (!consultDialog.open) consultDialog.showModal();
    } else {
      consultDialog.setAttribute("open", "");
    }

    syncDialogLock();
    window.requestAnimationFrame(() => consultName.focus());
  };

  const closeConsultation = () => {
    if (!consultDialog || !consultDialog.open) return;
    consultDialog.close();
    syncDialogLock();
  };

  consultClose.addEventListener("click", closeConsultation);
  consultDone.addEventListener("click", closeConsultation);

  consultDialog.addEventListener("close", () => {
    syncDialogLock();
    resetConsultation();
  });

  consultDialog.addEventListener("click", (event) => {
    if (event.target !== consultDialog) return;

    const rect = consultDialog.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (clickedOutside) closeConsultation();
  });

  consultForm.addEventListener("input", () => {
    consultError.hidden = true;
  });

  const formatDate = (value) => {
    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  consultForm.addEventListener("submit", (event) => {
    event.preventDefault();
    consultError.hidden = true;

    if (!consultForm.checkValidity()) {
      consultError.hidden = false;
      consultForm.reportValidity();
      return;
    }

    const data = new FormData(consultForm);
    const name = String(data.get("name") || "").trim();
    const contact = String(data.get("contact") || "").trim();
    const format = String(data.get("format") || "Онлайн");
    const date = String(data.get("date") || "");
    const time = String(data.get("time") || "");
    const task = String(data.get("task") || "").trim();

    const body = [
      `Имя: ${name}`,
      `Контакт: ${contact}`,
      `Формат: ${format}`,
      `Дата: ${formatDate(date)}`,
      `Время: ${time}`,
      "",
      "Задача:",
      task,
    ].join("\n");

    const subject = `Заявка на консультацию — ${name}`;
    const mailto = `mailto:hello@alexfed.dev?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    consultForm.hidden = true;
    consultSuccess.hidden = false;
    consultSuccess.focus();

    const link = document.createElement("a");
    link.href = mailto;
    link.style.display = "none";
    document.body.append(link);
    link.click();
    link.remove();
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const trigger = target.closest("[data-consult]");
    if (!trigger) return;

    event.preventDefault();
    openConsultation();
  });

  /* ---------- Copy email ---------- */

  const copyButton = document.getElementById("copyEmail");
  const toast = document.getElementById("toast");
  const toastText = toast.querySelector("span:last-child");
  let toastTimer;

  const showToast = (message) => {
    toastText.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  };

  const fallbackCopy = (text) => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.append(textarea);
    textarea.select();

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }

    textarea.remove();
    return copied;
  };

  copyButton.addEventListener("click", async () => {
    const email = copyButton.dataset.email;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        showToast("Email скопирован");
      } else if (fallbackCopy(email)) {
        showToast("Email скопирован");
      } else {
        showToast("Не удалось скопировать");
      }
    } catch {
      if (fallbackCopy(email)) {
        showToast("Email скопирован");
      } else {
        showToast("Не удалось скопировать");
      }
    }
  });

  /* ---------- Ambient background ---------- */

  const ambientCanvas = document.getElementById("ambientCanvas");

  if (ambientCanvas && !reduceMotion.matches) {
    const ctx = ambientCanvas.getContext("2d");
    const particleColors = ["90, 44, 160", "30, 158, 98"];
    let particles = [];
    let width = 0;
    let height = 0;
    let frameId = 0;

    const createParticles = () => {
      const count = Math.min(64, Math.max(22, Math.round(width / 24)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.7 + Math.random() * 1.9,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        alpha: 0.08 + Math.random() * 0.2,
        color: Math.random() < 0.62 ? particleColors[0] : particleColors[1],
      }));
    };

    const resizeAmbient = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      ambientCanvas.width = Math.round(width * dpr);
      ambientCanvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    };

    const drawAmbient = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < -8) particle.x = width + 8;
        if (particle.x > width + 8) particle.x = -8;
        if (particle.y < -8) particle.y = height + 8;
        if (particle.y > height + 8) particle.y = -8;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${particle.color}, ${particle.alpha})`;
        ctx.fill();
      });

      frameId = window.requestAnimationFrame(drawAmbient);
    };

    const startAmbient = () => {
      if (frameId) return;
      resizeAmbient();
      drawAmbient();
    };

    const stopAmbient = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      ctx.clearRect(0, 0, width, height);
    };

    startAmbient();
    window.addEventListener("resize", resizeAmbient);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopAmbient();
      } else {
        startAmbient();
      }
    });

    if (typeof reduceMotion.addEventListener === "function") {
      reduceMotion.addEventListener("change", (event) => {
        if (event.matches) {
          stopAmbient();
        } else {
          startAmbient();
        }
      });
    }
  }

  /* ---------- Current year ---------- */

  const year = document.getElementById("currentYear");
  if (year) year.textContent = String(new Date().getFullYear());
})();

(() => {
  const htmlEl = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  const scrollProgress = document.getElementById("scroll-progress");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Theme initialization & smooth transition toggle
  const savedTheme = localStorage.getItem("shaheed_portfolio_theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    htmlEl.setAttribute("data-theme", savedTheme);
  }

  themeBtn?.addEventListener("click", () => {
    htmlEl.classList.add("theme-transition");
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", next);
    localStorage.setItem("shaheed_portfolio_theme", next);
    setTimeout(() => htmlEl.classList.remove("theme-transition"), 320);
  });

  // Mobile menu toggle
  mobileMenuBtn?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      mobileMenuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // Top scroll progress bar
  function updateScrollProgress() {
    if (!scrollProgress) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;
    scrollProgress.style.width = `${pct.toFixed(1)}%`;
  }
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  // Kinetic Role Rotator in Hero
  const roleEl = document.getElementById("role-rotator");
  const roles = [
    "split-compute edge vision robots",
    "deterministic ESP32 firmware & failsafes",
    "2D LiDAR + IMU autonomous navigation",
    "6-DOF pick-and-place manipulators"
  ];
  let roleIdx = 0;
  if (roleEl && !prefersReduced) {
    setInterval(() => {
      roleEl.classList.add("is-switching");
      setTimeout(() => {
        roleIdx = (roleIdx + 1) % roles.length;
        roleEl.textContent = roles[roleIdx];
        roleEl.classList.remove("is-switching");
      }, 260);
    }, 3400);
  }

  // Hero Visual Carousel
  const slidesMeta = [
    { title: "Smart Agrobot Hexapod", sub: "RPi 3B+ YOLO11n ↔ ESP32 PCA9685" },
    { title: "Autonomous Navigation Robot", sub: "UNO Q • 2D LiDAR • Encoders • BNO055" },
    { title: "Offline Voice-Controlled Robot", sub: "Whisper STT • Ollama 1.4B • ESP-NOW" },
    { title: "6-DOF Robotic Arm", sub: "3× DS3225 + 3× MG996R • Kinematics" }
  ];
  const slideImgs = document.querySelectorAll(".carousel-img");
  const dotBtns = document.querySelectorAll(".dot-btn");
  const carouselTitle = document.getElementById("carousel-title");
  const carouselSub = document.getElementById("carousel-sub");
  const carouselBadge = document.getElementById("carousel-badge");
  let slideIdx = 0;
  let carouselTimer = null;

  function showSlide(index) {
    if (!slideImgs.length) return;
    slideIdx = (index + slideImgs.length) % slideImgs.length;
    slideImgs.forEach((img, i) => img.classList.toggle("active", i === slideIdx));
    dotBtns.forEach((dot, i) => dot.classList.toggle("active", i === slideIdx));
    const meta = slidesMeta[slideIdx];
    if (carouselTitle && meta) carouselTitle.textContent = meta.title;
    if (carouselSub && meta) carouselSub.textContent = meta.sub;
    if (carouselBadge) carouselBadge.textContent = `CONCEPT VISUAL • 0${slideIdx + 1} / 0${slideImgs.length}`;
  }

  function resetCarouselTimer() {
    if (prefersReduced) return;
    if (carouselTimer) clearInterval(carouselTimer);
    carouselTimer = setInterval(() => showSlide(slideIdx + 1), 4600);
  }

  document.getElementById("carousel-prev")?.addEventListener("click", () => {
    showSlide(slideIdx - 1);
    resetCarouselTimer();
  });

  document.getElementById("carousel-next")?.addEventListener("click", () => {
    showSlide(slideIdx + 1);
    resetCarouselTimer();
  });

  dotBtns.forEach((dot) => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.index || 0));
      resetCarouselTimer();
    });
  });

  resetCarouselTimer();

  // Animated Metric Counters
  if (!prefersReduced) {
    document.querySelectorAll(".metric-value[data-count]").forEach((el) => {
      const target = Number(el.dataset.count);
      const decimals = Number(el.dataset.decimals || 0);
      const suffix = el.dataset.suffix || "";
      const duration = 900;
      const start = performance.now();

      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = target * eased;
        el.textContent = decimals > 0
          ? `${val.toFixed(decimals)}${suffix}`
          : `${Math.round(val).toLocaleString()}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  // Scroll Reveal Transitions
  const revealEls = document.querySelectorAll(".reveal");
  if (!prefersReduced && "IntersectionObserver" in window && revealEls.length) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Flagship Smart Agrobot tabs
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.tab;
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      tabPanels.forEach((panel) => {
        const match = panel.id === targetId;
        panel.classList.toggle("active", match);
        panel.hidden = !match;
      });
    });
  });

  // Project category filters with smooth entrance transition
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      projectCards.forEach((card) => {
        const cats = (card.dataset.categories || "").split(" ");
        const show = filter === "all" || cats.includes(filter);
        card.classList.toggle("is-hidden", !show);
        if (show) {
          card.classList.remove("is-entering");
          void card.offsetWidth;
          card.classList.add("is-entering");
        }
      });
    });
  });

  // Copy-to-clipboard buttons
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = "Copied";
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = orig;
          btn.classList.remove("copied");
        }, 1600);
      } catch {
        btn.textContent = "Select";
      }
    });
  });

  // Project Deep-Dive Modal Data (grounded in verified repository & resume facts)
  const PROJECTS = {
    agrobot: {
      kicker: "2026 // MAJOR PROJECT // HARDWARE + CODE",
      title: "Smart Agrobot: AI-Driven Hexapod for Automated Weed Control",
      image: "assets/smart-agrobot.jpg",
      imageAlt: "Smart Agrobot hexapod hardware visual",
      repo: "https://github.com/shaheed123786/smart-agrobot",
      html: `
        <p><strong>Problem &amp; Split Architecture:</strong> Running neural vision inference and 14-channel servo timing on the same microcontroller introduces gait jitter. Smart Agrobot separates perception onto a <strong>Raspberry Pi 3B+</strong> and deterministic PWM actuation onto an <strong>ESP32</strong> over newline-delimited TCP (port 80).</p>
        <ul>
          <li><strong>Edge Vision (<code>pi/weed_event_esp32.py</code>):</strong> Captures <code>640&times;480</code> RGB888 frames via <code>Picamera2</code>, runs custom-trained <code>YOLO11n</code> (<code>imgsz=320</code>, <code>conf &ge; 0.50</code>, targeting <code>weed</code> class), and streams an annotated MJPEG dashboard on port <code>8080</code>.</li>
          <li><strong>Hysteresis State Machine:</strong> Confirms a weed only after <strong>3 consecutive detections</strong>, sends <code>HALT</code> and waits for <code>OK: HALT</code> before firing <code>WEED_DETECTED</code>, then requires <strong>6 consecutive non-weed frames</strong> before resuming gait.</li>
          <li><strong>Real-Time Firmware (<code>esp32/hexapod_controller/hexapod_controller.ino</code>):</strong> Drives 12 tripod leg servos (<code>Ch 0&ndash;11</code>) and a 2-DOF cutting arm (<code>Ch 12&ndash;13</code>) via <code>PCA9685</code> (I2C <code>0x40</code>, <code>50 Hz</code>), plus a cutter motor via <code>TB6612FNG</code> (GPIO <code>25/26/27/33</code>).</li>
          <li><strong>Safety Interlocks:</strong> <code>2 ms</code> TCP/Serial polling mid-step inside <code>move3Servos()</code>, <code>3-second</code> Pi heartbeat watchdog, immediate Wi-Fi/TCP drop halt, hard <code>2000 ms</code> cutter cutoff, and <code>systemd</code> boot startup.</li>
          <li><strong>Custom Dataset:</strong> Assembled and annotated <code>1,900+</code> images (maize, paddy, sugarcane, weed) and removed duplicate/augmented images to prevent validation leakage.</li>
        </ul>
      `
    },
    nav: {
      kicker: "2026 // MOBILE ROBOTICS // PROTOTYPE (5/5 UNIT TESTS)",
      title: "Autonomous Localization & Navigation Robot",
      image: "assets/nav-robot.jpg",
      imageAlt: "Autonomous Navigation Robot concept visual",
      repo: "https://github.com/shaheed123786/autonomous-nav-prototype",
      html: `
        <p><strong>Architecture:</strong> Designed for a differential-drive robot on <strong>Arduino UNO Q</strong> integrating a <strong>2D LiDAR (RPLIDAR A1)</strong>, <strong>wheel encoders</strong>, a <strong>9-axis IMU (BNO055)</strong>, and <strong>ultrasonic sensors</strong>.</p>
        <ul>
          <li><strong>Telemetry &amp; Odometry (<code>nav_controller.py</code>):</strong> Parses MCU telemetry frames (<code>T &lt;left_ticks&gt; &lt;right_ticks&gt; &lt;yaw_deg&gt; &lt;ultrasonic_cm&gt;</code>) and performs midpoint odometry with smooth <code>0..360&deg;</code> angle wrapping across <code>0&deg;</code>.</li>
          <li><strong>Waypoint &amp; Obstacle Control:</strong> Proportional heading steering (<code>KP_HEADING</code>), turn-in-place for large heading errors, proportional speed ramp-down inside <code>LIDAR_SLOW_MM</code>, and immediate safety stops on LiDAR front-cone obstacles (<code>&le;450 mm</code>), ultrasonic triggers (<code>&le;25 cm</code>), or stale MCU/LiDAR telemetry.</li>
          <li><strong>Verification Status:</strong> Built-in kinematics simulator (<code>--sim</code> and <code>--sim --obstacle</code>) and <code>5/5</code> unit tests in <code>test_nav_controller.py</code> pass cleanly; physical chassis constants (<code>WHEEL_RADIUS_M</code>, <code>TRACK_WIDTH_M</code>, <code>TICKS_PER_REV</code>) remain marked <code>TODO</code> for on-robot bench calibration.</li>
        </ul>
      `
    },
    voice: {
      kicker: "2025 // EDGE AI + WIRELESS // PROTOTYPE (5/5 UNIT TESTS)",
      title: "Offline Voice-Controlled Robot",
      image: "assets/voice-robot.jpg",
      imageAlt: "Offline Voice-Controlled Robot concept visual",
      repo: "https://github.com/shaheed123786/offline-voice-robot-prototype",
      html: `
        <p><strong>Pipeline:</strong> Fully internet-free voice-to-motion architecture: <strong>Host Mic &rarr; Offline Whisper STT &rarr; Local 1.4B Ollama LLM &rarr; USB Serial &rarr; ESP32 #1 &rarr; ESP-NOW &rarr; ESP32 #2 (Motors + Ultrasonic Safety)</strong>.</p>
        <ul>
          <li><strong>Fast-Path E-Stop:</strong> Any utterance containing <code>stop</code>, <code>halt</code>, or <code>freeze</code> immediately dispatches <code>STOP</code> without waiting for LLM inference.</li>
          <li><strong>Strict Command Validation (<code>voice_intent_bridge.py</code>):</strong> Rejects ambiguous or conflicting model outputs rather than guessing a motion direction, with deterministic keyword fallback if local Ollama times out.</li>
          <li><strong>Link Supervision:</strong> Periodic <code>0.2 s</code> serial heartbeats paired with a <code>3.0 s</code> motion auto-expiry watchdog and on-robot ultrasonic obstacle cutoff.</li>
          <li><strong>Verification Status:</strong> Verified in simulation (<code>--sim</code>) and <code>5/5</code> unit tests (mocked Ollama HTTP + serial transport); live microphone/Ollama and dual-ESP32 hardware execution depend on local model tag and physical pinout.</li>
        </ul>
      `
    },
    arm: {
      kicker: "2026 // MANIPULATION // IN PROGRESS",
      title: "6-DOF Robotic Arm",
      image: "assets/arm-6dof.jpg",
      imageAlt: "6-DOF Robotic Arm concept render",
      repo: null,
      html: `
        <p><strong>Design Goal:</strong> A 6-DOF servo-actuated pick-and-place manipulator combining an aluminium base and brackets with lightweight links.</p>
        <ul>
          <li><strong>Actuator Allocation:</strong> Uses <code>3&times; DS3225</code> high-torque servos on base/proximal joints and <code>3&times; MG996R</code> servos on distal/wrist joints.</li>
          <li><strong>First-Principles Torque Budgeting:</strong> Calculating static and dynamic joint torques (&tau; = r &middot; m &middot; g plus link mass and safety margin) so reach and payload targets match real servo stall limits rather than unverified estimates.</li>
          <li><strong>Current Work:</strong> Finalizing link geometry, bracket mass balance, and forward/inverse kinematics for pick-and-place trajectories.</li>
        </ul>
      `
    }
  };

  const modal = document.getElementById("project-modal");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalMedia = document.getElementById("modal-media");
  const modalBody = document.getElementById("modal-body");
  const modalFooter = document.getElementById("modal-footer");
  const modalClose = document.getElementById("modal-close");
  let lastTrigger = null;

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    lastTrigger?.focus();
  }

  function openModal(key, triggerEl) {
    const data = PROJECTS[key];
    if (!data || !modal) return;
    lastTrigger = triggerEl;
    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    if (modalMedia) {
      modalMedia.innerHTML = `<img src="${data.image}" alt="${data.imageAlt}"><span class="media-badge mono">CONCEPT VISUAL</span>`;
    }
    modalBody.innerHTML = data.html;
    modalFooter.innerHTML = data.repo
      ? `<a class="btn btn-sm btn-primary" href="${data.repo}" target="_blank" rel="noopener noreferrer">Open on GitHub</a><button class="btn btn-sm btn-secondary" type="button" id="modal-done-btn">Close</button>`
      : `<button class="btn btn-sm btn-secondary" type="button" id="modal-done-btn">Close</button>`;
    document.getElementById("modal-done-btn")?.addEventListener("click", closeModal);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  }

  document.querySelectorAll(".project-modal-trigger").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.project, btn));
  });

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });

  // Active nav highlighting on scroll
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-link");
  if ("IntersectionObserver" in window && sections.length && navItems.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navItems.forEach((item) => {
            item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
})();

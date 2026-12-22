/**
 * SK Imagery (@sk_imagery) — Interactive Gallery, Reels Player, Lightbox & Inquiry Workflow
 */

(() => {
  const data = window.SK_DATA;
  if (!data) return;

  let activeCategory = "all";
  let filteredItems = [...data.portfolio];
  let currentLightboxIndex = 0;
  let currentReelIndex = 0;

  // DOM References
  const heroStatsEl = document.getElementById("hero-stats");
  const stripEl = document.getElementById("editorial-strip");
  const filtersEl = document.getElementById("portfolio-filters");
  const portfolioGridEl = document.getElementById("portfolio-grid");
  const portfolioCountEl = document.getElementById("portfolio-count");
  const reelsGridEl = document.getElementById("reels-grid");
  const disciplinesGridEl = document.getElementById("disciplines-grid");
  const aboutParagraphsEl = document.getElementById("about-paragraphs");
  const processGridEl = document.getElementById("process-grid");
  const deliverablesGridEl = document.getElementById("deliverables-grid");
  const testimonialsGridEl = document.getElementById("testimonials-grid");
  const faqListEl = document.getElementById("faq-list");

  // Lightbox elements
  const lightboxEl = document.getElementById("lightbox");
  const lightboxBackdrop = document.getElementById("lightbox-backdrop");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxCategory = document.getElementById("lightbox-category");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxLocation = document.getElementById("lightbox-location");
  const lightboxStory = document.getElementById("lightbox-story");
  const lightboxCamera = document.getElementById("lightbox-camera");
  const lightboxLighting = document.getElementById("lightbox-lighting");
  const lightboxDeliverables = document.getElementById("lightbox-deliverables");
  const lightboxInquireBtn = document.getElementById("lightbox-inquire");
  const lightboxIgLink = document.getElementById("lightbox-ig-link");

  // Reel Modal elements
  const reelModalEl = document.getElementById("reel-modal");
  const reelBackdrop = document.getElementById("reel-modal-backdrop");
  const reelCloseBtn = document.getElementById("reel-modal-close");
  const reelIframe = document.getElementById("reel-iframe");
  const reelTagEl = document.getElementById("reel-modal-tag");
  const reelDateEl = document.getElementById("reel-modal-date");
  const reelTitleEl = document.getElementById("reel-modal-title");
  const reelCaptionEl = document.getElementById("reel-modal-caption");
  const reelPrevBtn = document.getElementById("reel-prev");
  const reelNextBtn = document.getElementById("reel-next");
  const reelInquireBtn = document.getElementById("reel-inquire");
  const reelIgLink = document.getElementById("reel-ig-link");

  // Navigation & Drawer
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerLinks = document.querySelectorAll(".drawer-link");
  const navLinks = document.querySelectorAll(".desktop-nav a");

  // Inquiry Form
  const inquiryForm = document.getElementById("inquiry-form");
  const inquirySuccess = document.getElementById("inquiry-success");
  const formError = document.getElementById("form-error");
  const disciplineSelect = document.getElementById("shoot-discipline");
  const coverageSelect = document.getElementById("shoot-coverage");
  const notesTextarea = document.getElementById("shoot-notes");
  const copyPhoneBtn = document.getElementById("copy-phone-btn");
  const copySummaryBtn = document.getElementById("copy-summary-btn");
  const resetFormBtn = document.getElementById("reset-form-btn");

  /* ------------------------------------------------------------------------
     Hydrate Studio Metadata & Static Sections from SK_DATA
     ------------------------------------------------------------------------ */
  function hydrateStudioContent() {
    document.getElementById("hero-eyebrow").textContent = data.hero.eyebrow;
    document.getElementById("hero-lead").textContent = data.studio.subtitle;
    document.getElementById("hero-image").src = data.hero.image;
    document.getElementById("hero-image").alt = data.hero.imageAlt;
    document.getElementById("hero-caption-code").textContent = data.hero.captionCode;
    document.getElementById("hero-caption-text").textContent = data.hero.captionText;

    document.getElementById("drawer-address").textContent = data.studio.address;
    document.getElementById("drawer-phone").textContent = data.studio.phone;
    document.getElementById("contact-address").textContent = data.studio.address;
    document.getElementById("contact-regions").textContent = data.studio.regions;

    const phoneLink = document.getElementById("contact-phone-link");
    phoneLink.textContent = data.studio.phone;
    phoneLink.href = data.studio.phoneHref;

    document.getElementById("contact-hours").textContent = data.studio.hours;
    document.getElementById("contact-ig-link").href = data.studio.instagramUrl;
    document.getElementById("contact-founder-link").href = data.studio.founderUrl;
    document.getElementById("about-ig-link").href = data.studio.instagramUrl;
    document.getElementById("footer-instagram").href = data.studio.instagramUrl;
    document.getElementById("current-year").textContent = String(new Date().getFullYear());

    heroStatsEl.innerHTML = data.studio.stats
      .map(
        (stat) => `
          <div>
            <dt>${stat.value}</dt>
            <dd>${stat.label}</dd>
          </div>
        `
      )
      .join("");

    stripEl.innerHTML = data.marqueeItems
      .map((item) => `<span class="strip-item">${item}</span>`)
      .join("");

    if (reelsGridEl && Array.isArray(data.reels)) {
      reelsGridEl.innerHTML = data.reels
        .map(
          (reel, index) => `
            <article
              class="reel-card"
              data-reel-index="${index}"
              tabindex="0"
              role="button"
              aria-label="Play ${reel.title} Instagram Reel"
            >
              <div class="reel-poster">
                <img src="${reel.cover}" alt="${reel.alt}" />
                <div class="reel-poster-shade">
                  <span class="reel-badge">${reel.tag}</span>
                  <span class="reel-play-pill">&#9654; Watch Reel</span>
                  <span class="mono-label" style="color:#fff;opacity:0.85;">${reel.date}</span>
                </div>
              </div>
              <div class="reel-body">
                <span class="mono-label">@sk_imagery · Reel</span>
                <h3>${reel.title}</h3>
                <p>${reel.caption}</p>
              </div>
            </article>
          `
        )
        .join("");
    }

    disciplinesGridEl.innerHTML = data.disciplines
      .map(
        (item) => `
          <article class="discipline-card reveal">
            <div>
              <span class="discipline-num">${item.number}</span>
              <h3>${item.title}</h3>
              <p>${item.summary}</p>
            </div>
            <div>
              <ul class="discipline-bullets">
                ${item.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
              </ul>
            </div>
          </article>
        `
      )
      .join("");

    document.getElementById("about-eyebrow").textContent = data.about.eyebrow;
    document.getElementById("about-heading").textContent = data.about.heading;
    document.getElementById("about-image").src = data.about.image;
    document.getElementById("about-image").alt = data.about.imageAlt;

    aboutParagraphsEl.innerHTML = data.about.paragraphs
      .map((p) => `<p>${p}</p>`)
      .join("");

    processGridEl.innerHTML = data.about.process
      .map(
        (step) => `
          <div class="process-item">
            <span class="mono-label">${step.step}</span>
            <h4>${step.title}</h4>
            <p>${step.detail}</p>
          </div>
        `
      )
      .join("");

    deliverablesGridEl.innerHTML = data.deliverables
      .map(
        (item) => `
          <article class="deliverable-card ${item.featured ? "is-featured" : ""} reveal">
            ${item.badge ? `<span class="deliverable-badge">${item.badge}</span>` : ""}
            <div>
              <span class="mono-label deliverable-tag">${item.tag}</span>
              <h3 class="deliverable-name">${item.name}</h3>
              <p class="deliverable-desc">${item.description}</p>
            </div>
            <ul class="deliverable-features">
              ${item.features.map((feat) => `<li>${feat}</li>`).join("")}
            </ul>
            <button
              type="button"
              class="btn btn-outline btn-full select-coverage-btn"
              data-coverage="${item.coverageValue}"
              data-title="${item.name}"
            >
              Request Custom Quote
            </button>
          </article>
        `
      )
      .join("");

    testimonialsGridEl.innerHTML = data.testimonials
      .map(
        (item) => `
          <figure class="testimonial-card reveal">
            <blockquote class="testimonial-quote">&ldquo;${item.quote}&rdquo;</blockquote>
            <figcaption>
              <p class="testimonial-author">${item.author}</p>
              <p class="testimonial-context">${item.context}</p>
            </figcaption>
          </figure>
        `
      )
      .join("");

    faqListEl.innerHTML = data.faqs
      .map(
        (faq, idx) => `
          <div class="faq-item">
            <button
              type="button"
              class="faq-trigger"
              aria-expanded="${idx === 0 ? "true" : "false"}"
              aria-controls="faq-panel-${idx}"
            >
              <span>${faq.question}</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-panel" id="faq-panel-${idx}" ${idx === 0 ? "" : "hidden"}>
              <p>${faq.answer}</p>
            </div>
          </div>
        `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Portfolio Filters & Grid Rendering
     ------------------------------------------------------------------------ */
  function renderFilters() {
    filtersEl.innerHTML = data.categories
      .map(
        (cat) => `
          <button
            type="button"
            role="tab"
            class="filter-btn ${cat.id === activeCategory ? "is-active" : ""}"
            aria-selected="${cat.id === activeCategory ? "true" : "false"}"
            data-category="${cat.id}"
          >
            ${cat.label}
          </button>
        `
      )
      .join("");
  }

  function renderPortfolio() {
    filteredItems =
      activeCategory === "all"
        ? [...data.portfolio]
        : data.portfolio.filter((item) => item.category === activeCategory);

    portfolioCountEl.textContent = `${filteredItems.length} ${
      filteredItems.length === 1 ? "Frame" : "Frames"
    }`;

    portfolioGridEl.innerHTML = filteredItems
      .map(
        (item, index) => `
          <figure
            class="portfolio-card"
            data-aspect="${item.aspect}"
            data-index="${index}"
            tabindex="0"
            role="button"
            aria-label="Open ${item.title} in gallery viewer"
          >
            <div class="portfolio-card-media">
              <img src="${item.image}" alt="${item.alt}" />
              <div class="portfolio-card-overlay">
                <span>${item.camera}</span>
                <span>View &rarr;</span>
              </div>
            </div>
            <figcaption class="portfolio-card-body">
              <div class="portfolio-card-meta">
                <span class="mono-label">${item.categoryLabel}</span>
                <span class="mono-label">${item.year}</span>
              </div>
              <h3 class="portfolio-card-title">${item.title}</h3>
              <p class="portfolio-card-location">${item.location}</p>
            </figcaption>
          </figure>
        `
      )
      .join("");
  }

  filtersEl.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;
    activeCategory = btn.dataset.category;
    renderFilters();
    renderPortfolio();
  });

  /* ------------------------------------------------------------------------
     Editorial Lightbox Modal
     ------------------------------------------------------------------------ */
  function updateLightboxContent() {
    const item = filteredItems[currentLightboxIndex];
    if (!item) return;

    lightboxImg.src = item.image;
    lightboxImg.alt = item.alt;
    lightboxCounter.textContent = `${String(currentLightboxIndex + 1).padStart(2, "0")} / ${String(
      filteredItems.length
    ).padStart(2, "0")}`;
    lightboxCategory.textContent = item.categoryLabel;
    lightboxTitle.textContent = item.title;
    lightboxLocation.textContent = `${item.location} · ${item.year}`;
    lightboxStory.textContent = item.story;
    lightboxCamera.textContent = item.camera;
    lightboxLighting.textContent = item.lighting;
    lightboxDeliverables.textContent = item.deliverables;
    lightboxIgLink.href = item.instagramUrl || data.studio.instagramUrl;
  }

  function openLightbox(index) {
    currentLightboxIndex = index;
    updateLightboxContent();
    lightboxEl.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightboxEl.hidden = true;
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    if (!filteredItems.length) return;
    currentLightboxIndex = (currentLightboxIndex + delta + filteredItems.length) % filteredItems.length;
    updateLightboxContent();
  }

  portfolioGridEl.addEventListener("click", (event) => {
    const card = event.target.closest(".portfolio-card");
    if (!card) return;
    openLightbox(Number(card.dataset.index));
  });

  portfolioGridEl.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest(".portfolio-card");
    if (!card) return;
    event.preventDefault();
    openLightbox(Number(card.dataset.index));
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxBackdrop.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  lightboxNext.addEventListener("click", () => stepLightbox(1));

  lightboxInquireBtn.addEventListener("click", () => {
    const item = filteredItems[currentLightboxIndex];
    closeLightbox();

    const categoryMap = {
      weddings: "Weddings",
      prewedding: "Pre-Wedding",
      family: "Baby Shoot",
      corporate: "Corporate",
      cinematography: "Cinematography"
    };
    if (item && categoryMap[item.category]) {
      disciplineSelect.value = categoryMap[item.category];
      notesTextarea.value = `Interested in a shoot inspired by "${item.title}" (${item.location}).`;
    }
    document.getElementById("inquire").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("client-name").focus(), 450);
  });

  /* ------------------------------------------------------------------------
     Instagram Reel Embed Modal Player
     ------------------------------------------------------------------------ */
  function updateReelModal() {
    const reel = data.reels[currentReelIndex];
    if (!reel) return;

    reelTagEl.textContent = reel.tag;
    reelDateEl.textContent = reel.date;
    reelTitleEl.textContent = reel.title;
    reelCaptionEl.textContent = reel.caption;
    reelIgLink.href = reel.url;
    reelIframe.src = reel.embedUrl;
  }

  function openReelModal(index) {
    currentReelIndex = index;
    updateReelModal();
    reelModalEl.hidden = false;
    document.body.style.overflow = "hidden";
    reelCloseBtn.focus();
  }

  function closeReelModal() {
    reelModalEl.hidden = true;
    reelIframe.removeAttribute("src");
    document.body.style.overflow = "";
  }

  function stepReel(delta) {
    if (!data.reels || !data.reels.length) return;
    currentReelIndex = (currentReelIndex + delta + data.reels.length) % data.reels.length;
    updateReelModal();
  }

  if (reelsGridEl) {
    reelsGridEl.addEventListener("click", (event) => {
      const card = event.target.closest(".reel-card");
      if (!card) return;
      openReelModal(Number(card.dataset.reelIndex));
    });

    reelsGridEl.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const card = event.target.closest(".reel-card");
      if (!card) return;
      event.preventDefault();
      openReelModal(Number(card.dataset.reelIndex));
    });
  }

  reelCloseBtn.addEventListener("click", closeReelModal);
  reelBackdrop.addEventListener("click", closeReelModal);
  reelPrevBtn.addEventListener("click", () => stepReel(-1));
  reelNextBtn.addEventListener("click", () => stepReel(1));

  reelInquireBtn.addEventListener("click", () => {
    const reel = data.reels[currentReelIndex];
    closeReelModal();
    disciplineSelect.value = "Cinematography";
    if (reel) {
      notesTextarea.value = `Looking for wedding / reel cinematography like "${reel.title}" (${reel.url}).`;
    }
    document.getElementById("inquire").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("client-name").focus(), 450);
  });

  document.addEventListener("keydown", (event) => {
    if (!lightboxEl.hidden) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") stepLightbox(-1);
      if (event.key === "ArrowRight") stepLightbox(1);
      return;
    }
    if (!reelModalEl.hidden) {
      if (event.key === "Escape") closeReelModal();
      if (event.key === "ArrowLeft") stepReel(-1);
      if (event.key === "ArrowRight") stepReel(1);
    }
  });

  /* ------------------------------------------------------------------------
     Deliverable Quote Pre-Fill
     ------------------------------------------------------------------------ */
  deliverablesGridEl.addEventListener("click", (event) => {
    const btn = event.target.closest(".select-coverage-btn");
    if (!btn) return;
    coverageSelect.value = btn.dataset.coverage;
    if (btn.dataset.coverage === "Stills + 4K Cinematography") {
      disciplineSelect.value = "Cinematography";
    } else if (btn.dataset.coverage === "Full Multi-Day Wedding") {
      disciplineSelect.value = "Weddings";
    }
    notesTextarea.value = `Interested in "${btn.dataset.title}" — please share availability and a custom quote.`;

    inquirySuccess.hidden = true;
    inquiryForm.hidden = false;
    document.getElementById("inquire").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("client-name").focus(), 450);
  });

  /* ------------------------------------------------------------------------
     FAQ Accordion
     ------------------------------------------------------------------------ */
  faqListEl.addEventListener("click", (event) => {
    const trigger = event.target.closest(".faq-trigger");
    if (!trigger) return;
    const expanded = trigger.getAttribute("aria-expanded") === "true";
    const panel = document.getElementById(trigger.getAttribute("aria-controls"));

    trigger.setAttribute("aria-expanded", String(!expanded));
    panel.hidden = expanded;
  });

  /* ------------------------------------------------------------------------
     Mobile Drawer & Active Nav State
     ------------------------------------------------------------------------ */
  function setDrawerOpen(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileDrawer.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setDrawerOpen(!isOpen);
  });

  drawerLinks.forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  /* ------------------------------------------------------------------------
     Copy Number & WhatsApp Inquiry Brief Builder
     ------------------------------------------------------------------------ */
  async function copyText(text, button, defaultLabel) {
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied!";
      setTimeout(() => {
        button.textContent = defaultLabel;
      }, 1800);
    } catch {
      button.textContent = "Copy manually";
    }
  }

  copyPhoneBtn.addEventListener("click", () => {
    copyText(data.studio.phone, copyPhoneBtn, "Copy Number");
  });

  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formError.hidden = true;

    const formData = new FormData(inquiryForm);
    const name = String(formData.get("name") || "").trim();
    const contact = String(formData.get("contact") || "").trim();
    const discipline = String(formData.get("discipline") || "").trim();
    const coverage = String(formData.get("coverage") || "").trim();
    const date = String(formData.get("date") || "").trim() || "Flexible";
    const location = String(formData.get("location") || "").trim() || "Chandigarh / Jind";
    const notes = String(formData.get("notes") || "").trim();

    if (!name || !contact || !notes) {
      formError.textContent = "Please enter your name, phone/email, and a short note about your shoot.";
      formError.hidden = false;
      return;
    }

    const briefText = [
      `SK Imagery (@sk_imagery) — New Inquiry`,
      `Client: ${name}`,
      `Contact: ${contact}`,
      `Shoot Type: ${discipline}`,
      `Coverage: ${coverage}`,
      `Date: ${date}`,
      `City / Venue: ${location}`,
      `Notes: ${notes}`
    ].join("\n");

    document.getElementById("summary-name").textContent = name;
    document.getElementById("summary-discipline").textContent = discipline;
    document.getElementById("summary-box").textContent = briefText;

    const waText = encodeURIComponent(briefText);
    document.getElementById("whatsapp-launch").href = `https://wa.me/918295391977?text=${waText}`;

    copySummaryBtn.onclick = () => copyText(briefText, copySummaryBtn, "Copy Brief");

    inquiryForm.hidden = true;
    inquirySuccess.hidden = false;
  });

  resetFormBtn.addEventListener("click", () => {
    inquirySuccess.hidden = true;
    inquiryForm.hidden = false;
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal & Section Highlighting
     ------------------------------------------------------------------------ */
  function initObservers() {
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));

      const sections = document.querySelectorAll("main section[id]");
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  hydrateStudioContent();
  renderFilters();
  renderPortfolio();
  initObservers();
})();

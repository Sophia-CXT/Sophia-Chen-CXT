{
  document.documentElement.classList.add("js");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Sidebar: highlight the section in view
  const links = [...document.querySelectorAll(".side-nav a")];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const setActive = (id) => {
    links.forEach((a) => {
      const on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("active", on);
      if (on) {
        a.setAttribute("aria-current", "true");
      } else a.removeAttribute("aria-current");
    });
  };
  let clickLock = 0;
  // On touch screens there is no hover: the first tap opens the labels, the next tap jumps.
  const touch = matchMedia("(hover: none)").matches;
  links.forEach((a) =>
    a.addEventListener("click", (ev) => {
      const navEl = a.parentElement;
      if (touch && !navEl.classList.contains("open")) {
        ev.preventDefault();
        navEl.classList.add("open");
        return;
      }
      navEl.classList.remove("open");
      setActive(a.getAttribute("href").slice(1));
      clickLock = Date.now() + 900; // let the smooth scroll finish before scroll-spy takes over
    })
  );
  document.addEventListener("click", (ev) => {
    const navEl = document.querySelector(".side-nav");
    if (!navEl.contains(ev.target)) navEl.classList.remove("open");
  });
  const spy = () => {
    if (Date.now() < clickLock) return;
    const line = innerHeight * 0.35;
    let current = sections[0];
    for (const s of sections) if (s.getBoundingClientRect().top <= line) current = s;
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1];
    setActive(current.id);
  };

  // ---- Hero parallax: far ridges drift slower than near ones, title lifts and fades
  const hero = document.querySelector(".hero");
  const layers = [...document.querySelectorAll(".layer")];
  const copy = document.querySelector(".hero-copy");
  const parallax = () => {
    const y = scrollY, h = hero.offsetHeight;
    if (y > h) return;
    layers.forEach((l) => (l.style.transform = `translate3d(0, ${y * parseFloat(l.dataset.speed)}px, 0)`));
    const t = Math.min(y / (h * 0.55), 1);
    copy.style.transform = `translate3d(0, ${y * 0.35}px, 0) scale(${1 - t * 0.06})`;
    copy.style.opacity = 1 - t;
  };

  // ---- Nav dashes turn white while over the dark sky
  const nav = document.querySelector(".side-nav");
  const navTone = () => {
    const navMid = nav.getBoundingClientRect().top + nav.offsetHeight / 2;
    nav.classList.toggle("on-dark", hero.getBoundingClientRect().bottom - innerHeight * 0.35 > navMid);
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      spy(); navTone();
      if (!reduce) parallax();
      ticking = false;
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  // ---- Off the Clock: expandable rows
  document.querySelectorAll(".hobby-head").forEach((btn) =>
    btn.addEventListener("click", () => {
      const open = btn.parentElement.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    })
  );

  // ---- Project pop-ups
  const modal = document.querySelector(".modal");
  if (modal) {
    const body = modal.querySelector(".modal-body");
    let opener = null;
    const close = () => {
      if (!modal.open || modal.classList.contains("closing")) return;
      modal.querySelectorAll("video").forEach((v) => v.pause());
      if (reduce) { modal.close(); return; }
      modal.classList.add("closing");
      setTimeout(() => { modal.classList.remove("closing"); modal.close(); }, 280);
    };
    document.querySelectorAll(".proj").forEach((card) =>
      card.addEventListener("click", () => {
        const tpl = document.getElementById(card.dataset.modal);
        if (!tpl) return;
        body.replaceChildren(tpl.content.cloneNode(true));
        const h = body.querySelector("h3");
        if (h) h.id = "modal-title";
        body.scrollTop = 0;
        opener = card;
        modal.showModal();
        body.focus({ preventScroll: true });
        document.body.style.overflow = "hidden";
      })
    );
    modal.querySelector(".modal-close").addEventListener("click", close);
    modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
    modal.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
    modal.addEventListener("close", () => {
      document.body.style.overflow = "";
      if (opener) opener.focus({ preventScroll: true });
    });
  }

  // ---- Reveal on scroll, staggered among siblings
  const revealEls = document.querySelectorAll(".reveal");
  revealEls.forEach((el) => {
    const sibs = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
    el.style.setProperty("--d", `${Math.min(sibs.indexOf(el), 4) * 0.08}s`);
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("visible");
        revealObserver.unobserve(e.target);
      }),
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
}

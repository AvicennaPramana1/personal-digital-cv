(() => {
  "use strict";

  // ---------- 1. Mobile Navigation ----------
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // ---------- 2. Hero Page-Load Number Counters ----------
  function animateDecimal(el, target, duration = 900, delay = 0) {
    setTimeout(() => {
      const startTime = performance.now();
      function tick(now) {
        const t = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = (target * eased).toFixed(2).replace(".", ",");
        el.textContent = current;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }, delay);
  }

  function animateInt(el, target, suffix = "", duration = 780, delay = 0) {
    const start = target > 100 ? target - 20 : 0;
    setTimeout(() => {
      const startTime = performance.now();
      function tick(now) {
        const t = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = Math.round(start + (target - start) * eased);
        el.textContent = `${val}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }, delay);
  }

  const heroDecEl = document.querySelector("[data-hero-decimal]");
  if (heroDecEl) {
    animateDecimal(heroDecEl, parseFloat(heroDecEl.getAttribute("data-hero-decimal")), 950, 360);
  }
  const heroIntEl = document.querySelector("[data-hero-int]");
  if (heroIntEl) {
    animateInt(
      heroIntEl,
      parseInt(heroIntEl.getAttribute("data-hero-int"), 10),
      heroIntEl.getAttribute("data-hero-suffix") || "",
      800,
      460
    );
  }

  // ---------- 3. Scroll-Linked Hero Parallax & Stat Card Glide ----------
  const heroWatermark = document.getElementById("hero-watermark");
  const heroStatStack = document.getElementById("hero-stat-stack");
  let scrollTicking = false;

  function updateHeroScroll() {
    scrollTicking = false;
    const y = window.scrollY || window.pageYOffset;
    if (window.innerWidth > 960 && y < 780) {
      const progress = Math.min(Math.max(y / 460, 0), 1);
      if (heroWatermark) {
        heroWatermark.style.transform = `translate3d(-50%, ${(-y * 0.15).toFixed(1)}px, 0)`;
      }
      if (heroStatStack) {
        const dx = (-progress * 44).toFixed(1);
        const dy = (progress * 112).toFixed(1);
        heroStatStack.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      }
    } else {
      if (heroWatermark && y === 0) heroWatermark.style.transform = "translate3d(-50%, 0, 0)";
      if (heroStatStack && window.innerWidth <= 960) heroStatStack.style.transform = "";
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateHeroScroll);
      }
    },
    { passive: true }
  );

  // ---------- 4. Scroll Spy (Top Nav + Floating Mobile Bottom Bar) & Staggered Reveal ----------
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-link");
  const mobileBottomNav = document.getElementById("mobile-bottom-nav");
  const mnavItems = mobileBottomNav ? mobileBottomNav.querySelectorAll(".mnav-item") : [];
  const sectionToMnavIdx = {
    profile: 0,
    about: 1,
    projects: 2,
    skills: 3,
    certificates: 3,
    contact: 4
  };
  let mnavTapLock = false;
  let mnavLockTimer = null;

  function setMobileNavActive(idx) {
    if (!mobileBottomNav) return;
    mobileBottomNav.style.setProperty("--mnav-idx", String(idx));
    mnavItems.forEach((item) => {
      item.classList.toggle("active", Number(item.getAttribute("data-mnav-idx")) === idx);
    });
  }

  mnavItems.forEach((item) => {
    item.addEventListener("click", () => {
      const idx = Number(item.getAttribute("data-mnav-idx"));
      mnavTapLock = true;
      setMobileNavActive(idx);
      clearTimeout(mnavLockTimer);
      mnavLockTimer = setTimeout(() => {
        mnavTapLock = false;
      }, 750);
    });
  });

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navItems.forEach((item) => {
            item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
          });
          if (!mnavTapLock && id in sectionToMnavIdx) {
            setMobileNavActive(sectionToMnavIdx[id]);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  const revealEls = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        const visibleBatch = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => {
            const ra = a.target.getBoundingClientRect();
            const rb = b.target.getBoundingClientRect();
            if (Math.abs(ra.top - rb.top) > 24) return ra.top - rb.top;
            return ra.left - rb.left;
          });

        visibleBatch.forEach((entry, index) => {
          observer.unobserve(entry.target);
          setTimeout(() => {
            entry.target.classList.add("is-visible");
          }, index * 105);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // ---------- 5. Scroll-Triggered Bento Counters ----------
  const countEls = document.querySelectorAll("[data-count-target], [data-decimal-target]");
  if ("IntersectionObserver" in window) {
    const countObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          observer.unobserve(el);

          if (el.hasAttribute("data-decimal-target")) {
            animateDecimal(el, parseFloat(el.getAttribute("data-decimal-target")), 900, 80);
          } else {
            const target = parseInt(el.getAttribute("data-count-target"), 10);
            const suffix = el.getAttribute("data-count-suffix") || "";
            animateInt(el, target, suffix, 780, 80);
          }
        });
      },
      { threshold: 0.45 }
    );
    countEls.forEach((el) => countObserver.observe(el));
  }

  // ---------- 6. Interactive Comparison Width & Theme Swap ----------
  const compGrid = document.querySelector("[data-comp-grid]");
  const compCards = compGrid ? compGrid.querySelectorAll("[data-comp-card]") : [];

  if (compGrid && compCards.length === 2) {
    function setActiveComp(side) {
      compCards.forEach((card) => {
        card.classList.toggle("is-active", card.getAttribute("data-comp-card") === side);
      });
    }

    compCards.forEach((card) => {
      const side = card.getAttribute("data-comp-card");
      card.addEventListener("mouseenter", () => setActiveComp(side));
      card.addEventListener("focusin", () => setActiveComp(side));
    });

    compGrid.addEventListener("mouseleave", () => setActiveComp("right"));
  }

  // ---------- 7. Spotlight Auto-Playing & Interactive Carousel ----------
  const spotlightSlides = [
    {
      pill: "Career Objective",
      quote:
        "\u201CBerkomitmen membangun keahlian teknis yang solid di bidang Network Engineering dan Telekomunikasi melalui praktik laboratorium, sertifikasi industri, serta kerja tim yang komunikatif dan adaptif.\u201D",
      title: "Avicenna Harriz Pramana",
      sub: "D4 Telecommunication Engineering · Polines"
    },
    {
      pill: "Network & Lab Practice",
      quote:
        "\u201CTerbiasa merancang topologi jaringan, mengonfigurasi routing, switching, dan VLAN, serta melakukan isolasi gangguan konektivitas secara terstruktur menggunakan perangkat simulasi dan monitoring.\u201D",
      title: "Hands-On Practicum Focus",
      sub: "CCNA ITN & SRWE · Routing, Switching & TCP/IP"
    },
    {
      pill: "Character & Discipline",
      quote:
        "\u201CKeterlibatan aktif di ORMADA IMAKA dan latihan rutin di UKM Sports Karate membentuk kedisiplinan waktu, daya adaptasi cepat, dan komunikasi tim yang efektif.\u201D",
      title: "Campus Organizations",
      sub: "ORMADA IMAKA & UKM Sports Polines"
    }
  ];

  const spotlightCarousel = document.getElementById("spotlight-carousel");
  const spotlightLeft = spotlightCarousel?.querySelector(".spotlight-left");
  const spVisuals = spotlightCarousel ? spotlightCarousel.querySelectorAll("[data-sp-visual]") : [];
  const spPill = document.getElementById("spotlight-pill");
  const spQuote = document.getElementById("spotlight-quote");
  const spTitle = document.getElementById("spotlight-title");
  const spSub = document.getElementById("spotlight-sub");
  let spIndex = 0;
  let spTimer = null;

  function showSpotlightSlide(nextIdx) {
    if (!spotlightLeft || !spPill || !spQuote || !spTitle || !spSub) return;
    spIndex = (nextIdx + spotlightSlides.length) % spotlightSlides.length;
    spotlightLeft.classList.add("is-switching");
    spVisuals.forEach((vis) => {
      vis.classList.toggle("is-active", Number(vis.getAttribute("data-sp-visual")) === spIndex);
    });
    setTimeout(() => {
      const s = spotlightSlides[spIndex];
      spPill.textContent = s.pill;
      spQuote.textContent = s.quote;
      spTitle.textContent = s.title;
      spSub.textContent = s.sub;
      spotlightLeft.classList.remove("is-switching");
    }, 220);
  }

  // ---------- Live WIB Clock on Semarang Location Bento Card ----------
  const wibClockEl = document.getElementById("live-wib-clock");
  if (wibClockEl) {
    const wibFmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
    const updateClock = () => {
      wibClockEl.textContent = `${wibFmt.format(new Date())} WIB`;
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  function startSpotlightAuto() {
    clearInterval(spTimer);
    spTimer = setInterval(() => showSpotlightSlide(spIndex + 1), 5400);
  }

  if (spotlightCarousel) {
    document.getElementById("spotlight-prev")?.addEventListener("click", () => {
      showSpotlightSlide(spIndex - 1);
      startSpotlightAuto();
    });
    document.getElementById("spotlight-next")?.addEventListener("click", () => {
      showSpotlightSlide(spIndex + 1);
      startSpotlightAuto();
    });
    spotlightCarousel.addEventListener("mouseenter", () => clearInterval(spTimer));
    spotlightCarousel.addEventListener("mouseleave", startSpotlightAuto);
    startSpotlightAuto();
  }

  // ---------- 8. Save / Print PDF ----------
  document.getElementById("print-cv-btn")?.addEventListener("click", () => {
    window.print();
  });

  // ---------- 9. Project Filtering with Staggered Pop-Up ----------
  const filterBtns = document.querySelectorAll("[data-project-filter]");
  const projectCards = document.querySelectorAll(".showcase-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-project-filter");
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      let visibleIdx = 0;
      projectCards.forEach((card) => {
        const match = filter === "all" || card.getAttribute("data-project-category") === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.classList.remove("is-visible");
          const delay = visibleIdx * 95;
          setTimeout(() => card.classList.add("is-visible"), delay + 20);
          visibleIdx += 1;
        }
      });
    });
  });

  // ---------- 10. Smooth Height FAQ Accordion ----------
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const icon = item.querySelector(".faq-icon");

    trigger?.addEventListener("click", () => {
      const currentlyOpen = item.classList.contains("is-open");

      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
        const ic = other.querySelector(".faq-icon");
        if (ic) ic.textContent = "+";
      });

      if (!currentlyOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        if (icon) icon.textContent = "\u2212";
      }
    });
  });

  // ---------- 11. Detail Modal (Projects & Certificates) ----------
  const detailMap = {
    "vlan-routing": {
      tag: "Praktikum Jaringan",
      title: "Enterprise VLAN & Inter-VLAN Routing",
      summary:
        "Merancang dan mengonfigurasi jaringan lokal tersegmentasi agar lalu lintas antar-divisi lebih terstruktur dan aman.",
      points: [
        "Menyusun skema pengalamatan IP dan subnetting sesuai kebutuhan masing-masing segmen.",
        "Mengonfigurasi port access, IEEE 802.1Q trunking, serta Router-on-a-Stick.",
        "Menguji konektivitas end-to-end serta memverifikasi tabel routing."
      ],
      tags: ["VLAN", "802.1Q Trunk", "Subnetting", "Routing & Switching"]
    },
    "perf-monitoring": {
      tag: "Praktikum & Monitoring",
      title: "Network Performance & Troubleshooting",
      summary:
        "Evaluasi performa jaringan dan penanganan gangguan konektivitas menggunakan perangkat simulasi dan monitoring.",
      points: [
        "Mengamati metrik latency, packet loss, dan throughput pada simulasi trafik.",
        "Melokalisasi gangguan secara bertahap mengikuti model OSI dan TCP/IP.",
        "Menyusun laporan hasil pengujian beserta langkah perbaikan."
      ],
      tags: ["TCP/IP", "Monitoring", "Troubleshooting"]
    },
    "telecom-device": {
      tag: "Praktikum Telekomunikasi",
      title: "Digital Communication & Transmission Lab",
      summary:
        "Praktikum penunjang bidang telekomunikasi mengenai sistem komunikasi digital, perangkat komunikasi, dan teknologi transmisi.",
      points: [
        "Menganalisis karakteristik perangkat komunikasi dan rangkaian elektronika telekomunikasi.",
        "Memahami alur transmisi data dari sisi fisik hingga jaringan komputer."
      ],
      tags: ["Komunikasi Digital", "Transmisi", "Elektronika Telekomunikasi"]
    },
    "digital-cv": {
      tag: "Web Development",
      title: "Personal Digital CV & IPv4 Subnet Lab",
      summary:
        "Website identitas digital modern bertema Light Crimson dengan tata letak editorial & bento yang dibangun menggunakan HTML5, CSS3, dan JavaScript.",
      points: [
        "Menyajikan seluruh bagian identitas profesional secara responsif di desktop maupun smartphone.",
        "Dilengkapi animasi pop-up & scroll interaktif, filter proyek, FAQ akordeon, modal detail materi, cetak PDF, dan kalkulator subnetting IPv4."
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "Vercel"]
    },
    "ccna-itn": {
      tag: "Cisco Networking Academy",
      title: "CCNA: Introduction to Networks",
      summary:
        "Sertifikasi kompetensi dasar jaringan komputer yang memvalidasi pemahaman protokol komunikasi data dan konfigurasi dasar perangkat.",
      points: [
        "Memahami arsitektur jaringan, model OSI & TCP/IP, serta proses enkapsulasi data.",
        "Menguasai pengalamatan IPv4, subnetting, serta pengenalan IPv6.",
        "Melakukan konfigurasi dasar switch dan router Cisco IOS."
      ],
      tags: ["OSI & TCP/IP", "IPv4/IPv6", "Subnetting", "Cisco IOS"]
    },
    "ccna-srwe": {
      tag: "Cisco Networking Academy",
      title: "CCNA: Switching, Routing, and Wireless Essentials",
      summary:
        "Sertifikasi tingkat lanjutan yang berfokus pada konfigurasi switching, keamanan LAN dasar, wireless LAN, dan routing.",
      points: [
        "Konfigurasi VLAN, Inter-VLAN Routing, Spanning Tree Protocol (STP), dan EtherChannel.",
        "Implementasi DHCPv4/v6, FHRP, dan keamanan dasar port switch.",
        "Konfigurasi dasar Wireless LAN (WLAN) dan static/default routing."
      ],
      tags: ["VLAN", "STP", "EtherChannel", "Port Security", "Static Routing"]
    }
  };

  const detailModal = document.getElementById("detail-modal");
  const modalTag = document.getElementById("modal-tag");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalPoints = document.getElementById("modal-points");
  const modalTags = document.getElementById("modal-tags");

  function openModal(modalEl) {
    modalEl.hidden = false;
    modalEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
    modalEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function openDetailKey(key) {
    const item = detailMap[key];
    if (!item || !detailModal) return;

    modalTag.textContent = item.tag;
    modalTitle.textContent = item.title;
    modalSummary.textContent = item.summary;

    modalPoints.replaceChildren(
      ...item.points.map((pt) => {
        const li = document.createElement("li");
        li.textContent = pt;
        return li;
      })
    );

    modalTags.replaceChildren(
      ...item.tags.map((tg) => {
        const span = document.createElement("span");
        span.className = "soft-pill";
        span.textContent = tg;
        return span;
      })
    );

    openModal(detailModal);
  }

  document.querySelectorAll("[data-open-detail]").forEach((el) => {
    el.addEventListener("click", () => openDetailKey(el.getAttribute("data-open-detail")));
    if (el.getAttribute("role") === "button") {
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openDetailKey(el.getAttribute("data-open-detail"));
        }
      });
    }
  });

  document.getElementById("close-modal-btn")?.addEventListener("click", () => closeModal(detailModal));

  // ---------- 12. IPv4 Subnet Calculator ----------
  const subnetModal = document.getElementById("subnet-modal");
  const ipInput = document.getElementById("ip-input");
  const cidrInput = document.getElementById("cidr-input");
  const subnetError = document.getElementById("subnet-error");

  function intToIp(num) {
    return [
      (num >>> 24) & 255,
      (num >>> 16) & 255,
      (num >>> 8) & 255,
      num & 255
    ].join(".");
  }

  function calculateSubnet() {
    if (!ipInput || !cidrInput) return;
    const rawIp = ipInput.value.trim();
    const cidr = Number.parseInt(cidrInput.value, 10);
    const octets = rawIp.split(".");

    const validOctets =
      octets.length === 4 &&
      octets.every((o) => /^\d+$/.test(o) && Number(o) >= 0 && Number(o) <= 255);

    if (!validOctets || Number.isNaN(cidr) || cidr < 1 || cidr > 32) {
      subnetError.textContent = "Masukkan alamat IPv4 yang valid (contoh: 192.168.10.25) dan prefix /1 - /32.";
      return;
    }

    subnetError.textContent = "";
    const ipInt =
      ((Number(octets[0]) << 24) |
        (Number(octets[1]) << 16) |
        (Number(octets[2]) << 8) |
        Number(octets[3])) >>> 0;

    const maskInt = (0xffffffff << (32 - cidr)) >>> 0;
    const networkInt = (ipInt & maskInt) >>> 0;
    const broadcastInt = (networkInt | (~maskInt >>> 0)) >>> 0;

    let hostRange = "-";
    let usableHosts = 0;

    if (cidr === 32) {
      hostRange = intToIp(networkInt);
      usableHosts = 1;
    } else if (cidr === 31) {
      hostRange = `${intToIp(networkInt)} - ${intToIp(broadcastInt)} (Point-to-Point)`;
      usableHosts = 2;
    } else {
      hostRange = `${intToIp((networkInt + 1) >>> 0)} - ${intToIp((broadcastInt - 1) >>> 0)}`;
      usableHosts = Math.pow(2, 32 - cidr) - 2;
    }

    document.getElementById("res-network").textContent = intToIp(networkInt);
    document.getElementById("res-broadcast").textContent = intToIp(broadcastInt);
    document.getElementById("res-mask").textContent = intToIp(maskInt);
    document.getElementById("res-range").textContent = hostRange;
    document.getElementById("res-hosts").textContent = usableHosts.toLocaleString("id-ID");
  }

  document.getElementById("open-subnet-btn")?.addEventListener("click", () => {
    calculateSubnet();
    openModal(subnetModal);
  });
  document.getElementById("close-subnet-btn")?.addEventListener("click", () => closeModal(subnetModal));
  ipInput?.addEventListener("input", calculateSubnet);
  cidrInput?.addEventListener("input", calculateSubnet);

  [detailModal, subnetModal].forEach((modal) => {
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      [detailModal, subnetModal].forEach((m) => {
        if (m && !m.hidden) closeModal(m);
      });
    }
  });

  // ---------- 13. Copy Email & Contact Form ----------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2500);
  }

  document.getElementById("copy-email-btn")?.addEventListener("click", async (e) => {
    const value = e.currentTarget.getAttribute("data-copy");
    try {
      await navigator.clipboard.writeText(value);
      showToast("Alamat email berhasil disalin");
    } catch {
      showToast("Email: " + value);
    }
  });

  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const subject = document.getElementById("sender-subject").value.trim();
    const message = document.getElementById("sender-message").value.trim();

    if (!name || !subject || !message) {
      formFeedback.textContent = "Harap lengkapi nama, subjek, dan pesan terlebih dahulu.";
      return;
    }

    const body = `Halo Avicenna,%0D%0A%0D%0ANama/Instansi: ${encodeURIComponent(name)}%0D%0A%0D%0A${encodeURIComponent(message)}`;
    window.location.href = `mailto:avicennabramana@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    formFeedback.textContent = "Membuka aplikasi email Anda...";
    showToast("Draft email siap dikirim");
  });

  // ---------- 14. Footer Year ----------
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();

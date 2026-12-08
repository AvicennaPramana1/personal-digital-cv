(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  // ---------- 2. Scroll Spy & Reveal ----------
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-link");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navItems.forEach((item) => {
          item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach((sec) => sectionObserver.observe(sec));

  const revealEls = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        const visibleBatch = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.target.getBoundingClientRect().top - b.target.getBoundingClientRect().top);

        visibleBatch.forEach((entry, index) => {
          observer.unobserve(entry.target);
          setTimeout(() => {
            entry.target.classList.add("is-visible");
          }, index * 110);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // ---------- 3. Scroll-Triggered Number Counters ----------
  const countEls = document.querySelectorAll("[data-count-target]");
  if (!reducedMotion && "IntersectionObserver" in window) {
    const countObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute("data-count-target"), 10);
          const suffix = el.getAttribute("data-count-suffix") || "";
          const start = target > 100 ? target - 18 : 0;
          const duration = 650;
          const startTime = performance.now();

          function tick(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            const val = Math.round(start + (target - start) * progress);
            el.textContent = `${val}${suffix}`;
            if (progress < 1) requestAnimationFrame(tick);
          }

          requestAnimationFrame(tick);
          observer.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    countEls.forEach((el) => countObserver.observe(el));
  }

  // ---------- 4. Save / Print PDF ----------
  document.getElementById("print-cv-btn")?.addEventListener("click", () => {
    window.print();
  });

  // ---------- 5. Project Filtering ----------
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
        if (match && !reducedMotion) {
          card.classList.remove("is-visible");
          setTimeout(() => card.classList.add("is-visible"), visibleIdx * 90);
          visibleIdx += 1;
        }
      });
    });
  });

  // ---------- 6. FAQ Accordion ----------
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const panel = item.querySelector(".faq-panel");
    const icon = item.querySelector(".faq-icon");

    trigger?.addEventListener("click", () => {
      const currentlyOpen = item.classList.contains("is-open");

      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
        const p = other.querySelector(".faq-panel");
        if (p) p.hidden = true;
        const ic = other.querySelector(".faq-icon");
        if (ic) ic.textContent = "+";
      });

      if (!currentlyOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        if (panel) panel.hidden = false;
        if (icon) icon.textContent = "−";
      }
    });
  });

  // ---------- 7. Detail Modal (Projects & Certificates) ----------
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
        "Dilengkapi filter proyek, FAQ akordeon, modal detail materi, cetak PDF, dan kalkulator subnetting IPv4."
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

  // ---------- 8. IPv4 Subnet Calculator ----------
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

  // ---------- 9. Copy Email & Contact Form ----------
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

  // ---------- 10. Footer Year ----------
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();

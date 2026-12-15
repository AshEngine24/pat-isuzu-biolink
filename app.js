(() => {
  if (typeof SITE_CONFIG === "undefined") {
    console.error("ไม่พบไฟล์ config.js");
    return;
  }

  const SERVICE_ICONS = {
    car:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>',
    truck:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>',
    wrench:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    shield:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>',
  };

  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      showToast(successMsg);
    } catch {
      showToast("ไม่สามารถคัดลอกอัตโนมัติได้ กรุณาคัดลอกด้วยตนเอง");
    }
  }

  function bindSocialLink(anchorId, data, label) {
    const el = document.getElementById(anchorId);
    if (!el || !data) return;

    const isPlaceholder = !data.url || data.url === "#";
    el.href = isPlaceholder ? "#" : data.url;

    if (isPlaceholder) {
      el.removeAttribute("target");
      el.addEventListener("click", (e) => {
        e.preventDefault();
        showToast(`ยังไม่ได้ตั้งค่าลิงก์ ${label} (เพิ่มลิงก์ได้ที่ไฟล์ config.js)`);
      });
    }
  }

  function hydratePage() {
    const avatarImg = document.getElementById("avatar-img");
    const avatarSvg = document.getElementById("avatar-fallback-svg");
    if (avatarImg && avatarSvg) {
      if (SITE_CONFIG.avatarImage) {
        avatarImg.src = SITE_CONFIG.avatarImage;
        avatarImg.alt = SITE_CONFIG.avatarAlt || SITE_CONFIG.brandName;
        avatarImg.hidden = false;
        avatarSvg.hidden = true;
        avatarImg.addEventListener("error", () => {
          avatarImg.hidden = true;
          avatarSvg.hidden = false;
        });
      } else {
        avatarImg.hidden = true;
        avatarSvg.hidden = false;
      }
    }

    document.getElementById("brand-name").textContent = SITE_CONFIG.brandName;
    document.getElementById("sub-title").textContent = SITE_CONFIG.subTitle;
    document.getElementById("status-text").textContent = SITE_CONFIG.statusText;
    document.getElementById("location-short").textContent = SITE_CONFIG.locationShort;
    document.getElementById("bio-text").textContent = SITE_CONFIG.bio;

    const callBtn = document.getElementById("call-btn");
    callBtn.href = SITE_CONFIG.phoneHref;
    document.getElementById("call-title").textContent = SITE_CONFIG.callTitle;
    document.getElementById("phone-display").textContent = SITE_CONFIG.phoneDisplay;
    document.getElementById("qr-modal-subtitle").textContent =
      `เซลคุณภัทร์ • ${SITE_CONFIG.phoneDisplay}`;

    // Socials
    const { facebook, tiktok, youtube, line } = SITE_CONFIG.socials;
    document.getElementById("fb-name").textContent = facebook.name;
    document.getElementById("fb-handle").textContent = facebook.handle;
    bindSocialLink("link-facebook", facebook, "Facebook");

    document.getElementById("tiktok-name").textContent = tiktok.name;
    document.getElementById("tiktok-handle").textContent = tiktok.handle;
    bindSocialLink("link-tiktok", tiktok, "TikTok");

    document.getElementById("yt-name").textContent = youtube.name;
    document.getElementById("yt-handle").textContent = youtube.handle;
    bindSocialLink("link-youtube", youtube, "YouTube");

    document.getElementById("line-name").textContent = line.name;
    document.getElementById("line-handle").textContent = line.handle;
    bindSocialLink("link-line", line, "LINE");

    // Maps
    const mapsLink = document.getElementById("link-maps");
    mapsLink.href = SITE_CONFIG.mapsUrl;
    document.getElementById("maps-label").textContent = SITE_CONFIG.mapsLabel;
    document.getElementById("address-full").textContent = SITE_CONFIG.addressFull;

    // Services
    const servicesGrid = document.getElementById("services-grid");
    servicesGrid.innerHTML = SITE_CONFIG.services
      .map(
        (srv) => `
          <article class="service-item">
            <div class="service-icon" aria-hidden="true">
              ${SERVICE_ICONS[srv.icon] || SERVICE_ICONS.truck}
            </div>
            <h3 class="service-title">${srv.title}</h3>
            <p class="service-desc">${srv.desc}</p>
          </article>
        `
      )
      .join("");

    document.getElementById("footer-note").textContent = SITE_CONFIG.footerNote;
  }

  function setupInteractions() {
    // Copy Phone
    document.getElementById("copy-phone-btn").addEventListener("click", () => {
      copyText(
        SITE_CONFIG.phoneDisplay,
        `คัดลอกเบอร์ ${SITE_CONFIG.phoneDisplay} แล้ว`
      );
    });

    // Share Button
    document.getElementById("share-btn").addEventListener("click", async () => {
      const shareData = {
        title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.subTitle}`,
        text: `ช่องทางติดต่อ ${SITE_CONFIG.brandName} (เซลคุณภัทร์) โทร ${SITE_CONFIG.phoneDisplay}`,
        url: window.location.href,
      };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch {
          return;
        }
      }
      copyText(window.location.href, "คัดลอกลิงก์หน้านี้แล้ว");
    });

    // QR Code Modal
    const modal = document.getElementById("qr-modal");
    const qrImg = document.getElementById("qr-image");
    const qrFallback = document.getElementById("qr-fallback");

    function openModal() {
      const targetUrl = encodeURIComponent(window.location.href);
      qrFallback.hidden = true;
      qrImg.hidden = false;
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=210x210&margin=10&data=${targetUrl}`;
      modal.hidden = false;
    }

    function closeModal() {
      modal.hidden = true;
    }

    qrImg.addEventListener("error", () => {
      qrImg.hidden = true;
      qrFallback.hidden = false;
    });

    document.getElementById("qr-btn").addEventListener("click", openModal);
    document.getElementById("qr-close-btn").addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });

    document.getElementById("qr-copy-url-btn").addEventListener("click", () => {
      copyText(window.location.href, "คัดลอกลิงก์หน้านี้แล้ว");
    });
  }

  hydratePage();
  setupInteractions();
})();

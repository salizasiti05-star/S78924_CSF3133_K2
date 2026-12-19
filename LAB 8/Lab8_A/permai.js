document.addEventListener("DOMContentLoaded", () => {
  // 1. Keep footer copyright year up to date
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Close mobile navbar collapse automatically after tapping a nav link
  const navCollapseEl = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        const collapseInstance = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        collapseInstance.hide();
      }
    });
  });

  // 3. Highlight active navigation link based on scroll position
  const sections = document.querySelectorAll("header[id], section[id]");
  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 140;
    let currentId = "home";

    sections.forEach((section) => {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const targetId = (link.getAttribute("href") || "").replace("#", "");
      const isActive = targetId === currentId;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // 4. Pre-select room type when clicking "Book" on a room card
  const roomSelect = document.getElementById("roomType");
  document.querySelectorAll(".book-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const roomName = btn.getAttribute("data-room");
      if (roomSelect && roomName) {
        roomSelect.value = roomName;
        roomSelect.classList.remove("is-invalid");
      }
    });
  });

  // 5. Pre-select Sea View Deluxe when claiming Today's Offer from modal
  const claimOfferBtn = document.getElementById("claimOfferBtn");
  if (claimOfferBtn && roomSelect) {
    claimOfferBtn.addEventListener("click", () => {
      roomSelect.value = "Sea View Deluxe";
    });
  }

  // 6. Bootstrap 5 form validation + confirmation alert
  const form = document.getElementById("bookingForm");
  const alertBox = document.getElementById("enquiryAlert");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        if (alertBox) {
          alertBox.classList.add("d-none");
        }
        return;
      }

      form.classList.add("was-validated");
      if (alertBox) {
        alertBox.classList.remove("d-none");
        alertBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }
});
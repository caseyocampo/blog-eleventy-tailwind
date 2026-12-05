// ========================================
// Responsive navigation menu
// ========================================

const menuBtn = document.getElementById("menu-btn");
const menuList = document.getElementById("menu-list");
const header = document.getElementsByTagName("header")[0];
const mobileBreakpoint = window.matchMedia("(max-width: 639px)");
const navLinks = document.querySelectorAll(".nav-link");

// Open or close the menu
function toggleMenu() {
  const isHidden = menuList.classList.toggle("hidden");

  menuBtn.setAttribute("aria-expanded", String(!isHidden));
}

// Close the menu
function closeMenu() {
  menuList.classList.add("hidden");
  menuBtn.setAttribute("aria-expanded", "false");
}

// Initialize mobile navigation
if (menuBtn && menuList) {
  menuBtn.addEventListener("click", toggleMenu);

  // Close mobile menu when a navigation link is selected
  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (!mobileBreakpoint.matches) return;

      // Preserve modified click behavior
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
        return;
      }

      closeMenu();

      // Move focus to the destination section
      const targetId = link.hash.slice(1);
      const target = document.getElementById(targetId);

      if (target) {
        if (!target.hasAttribute("tabindex")) {
          target.setAttribute("tabindex", "-1");
        }

        target.focus({ preventScroll: true });
      } else {
        menuBtn.focus();
      }
    });
  });

  // Close the menu when Escape is pressed
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      mobileBreakpoint.matches &&
      !menuList.classList.contains("hidden")
    ) {
      closeMenu();
      menuBtn.focus();
    }
  });

  // Reset menu state when switching between screen sizes
  mobileBreakpoint.addEventListener("change", () => {
    const focusWasInMenu = menuList.contains(document.activeElement);

    closeMenu();

    if (mobileBreakpoint.matches && focusWasInMenu) {
      menuBtn.focus();
    }
  });
}

// ========================================
// Style active navigation link
// ========================================

const currentUrl = window.location.href;

// Extract the slug from the URL
const getSlug = (url) => new URL(url).pathname.match(/[^\/]+/g);

const currentSlug = getSlug(currentUrl);

// Apply active link styling
navLinks.forEach((link) => {
  if (currentSlug && link.textContent.trim().toLowerCase() === currentSlug[0]) {
    link.classList.add("current-link");
  }
});

// ========================================
// Display current year
// ========================================

function updateCurrentYear() {
  const yearElement = document.getElementById("currentYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", updateCurrentYear);
} else {
  updateCurrentYear();
}

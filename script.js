/* Inioluwa AI & Data Solutions — V1
   Replace the placeholder values in SITE_CONFIG when your contact details
   and deployed project URLs are ready. */

const SITE_CONFIG = {
  whatsapp: "+2348107811636",
  email: "oluinioluwa814@gmail.com",
  projects: {
    wealth: "https://huggingface.co/spaces/oluinioluwa814/WealthMangementAdvisor",
    telecom: "https://huggingface.co/spaces/oluinioluwa814/Telecommunications",
    briefly: "https://huggingface.co/spaces/oluinioluwa814/PDF",
    "fake-news":
"https://fake-news-6tab.onrender.com/"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  // Mobile navigation
  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("open", !isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
      }
    });
  }

  // Highlight the navigation item for the section currently in view.
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            const active = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("active", active);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach((section) => observer.observe(section));
  }

  // Update the footer year automatically.
  const year = document.querySelector("#current-year");
  if (year) year.textContent = new Date().getFullYear();

  // Project links: update the URLs in SITE_CONFIG above when demos are ready.
  document.querySelectorAll("[data-project-link]").forEach((link) => {
    const projectKey = link.dataset.projectLink;
    const projectUrl = SITE_CONFIG.projects[projectKey];
    if (projectUrl && projectUrl !== "#") {
      link.href = projectUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        alert("This project demo link will be added soon.");
      });
    }
  });

  // Contact details remain placeholders until you update SITE_CONFIG.
  const whatsappLink = document.querySelector('[data-contact="whatsapp"]');
  const emailLink = document.querySelector('[data-contact="email"]');

  if (whatsappLink) {
    const digits = SITE_CONFIG.whatsapp.replace(/\D/g, "");
    if (digits && SITE_CONFIG.whatsapp !== "********") {
      whatsappLink.href = `https://wa.me/${digits}`;
      whatsappLink.target = "_blank";
      whatsappLink.rel = "noopener noreferrer";
    } else {
      whatsappLink.addEventListener("click", (event) => {
        event.preventDefault();
        alert("Add your WhatsApp number in script.js to activate this contact link.");
      });
    }
  }

  if (emailLink) {
    if (SITE_CONFIG.email.includes("@")) {
      emailLink.href = `mailto:${SITE_CONFIG.email}`;
    } else {
      emailLink.addEventListener("click", (event) => {
        event.preventDefault();
        alert("Add your business email in script.js to activate this contact link.");
      });
    }
  }
});
      

import { SITE_CONFIG } from "./data.js";
import {
  renderAudience,
  renderDomains,
  renderFilters,
  renderFormatFeatures,
  renderModules,
  renderProducts,
} from "./render.js";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Rendu initial des sections dynamiques
  const filterBar = document.getElementById("catalog-filters");
  const productsGrid = document.getElementById("products-grid");
  const domainsGrid = document.getElementById("domains-grid");
  const modulesGrid = document.getElementById("modules-grid");
  const audienceList = document.getElementById("audience-list");
  const formatList = document.getElementById("format-list");

  renderFilters(filterBar, "all");
  renderProducts(productsGrid, "all");
  renderDomains(domainsGrid);
  renderModules(modulesGrid);
  renderAudience(audienceList);
  renderFormatFeatures(formatList);

  // 2. Filtrage du catalogue
  if (filterBar && productsGrid) {
    filterBar.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-category]");
      if (!btn) return;
      const category = btn.getAttribute("data-category") || "all";
      renderFilters(filterBar, category);
      renderProducts(productsGrid, category);
    });
  }

  // 3. Menu mobile
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  const setMenuOpen = (isOpen) => {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Fermer le menu de navigation" : "Ouvrir le menu de navigation"
    );
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = !mobileMenu.classList.contains("is-open");
      setMenuOpen(isOpen);
    });

    mobileMenu.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        setMenuOpen(false);
      }
    });
  }

  // 4. Modale d'aperçu de l'affiche officielle
  const posterModal = document.getElementById("poster-modal");
  const openModalBtn = document.getElementById("open-poster-modal");
  const closeModalBtns = document.querySelectorAll("[data-close-modal]");

  const setModalOpen = (isOpen) => {
    if (!posterModal) return;
    posterModal.classList.toggle("is-open", isOpen);
    posterModal.setAttribute("aria-hidden", isOpen ? "false" : "true");
    document.body.style.overflow = isOpen ? "hidden" : "";
  };

  if (openModalBtn) {
    openModalBtn.addEventListener("click", () => setModalOpen(true));
  }

  closeModalBtns.forEach((btn) => {
    btn.addEventListener("click", () => setModalOpen(false));
  });

  if (posterModal) {
    posterModal.addEventListener("click", (event) => {
      if (event.target === posterModal) {
        setModalOpen(false);
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setModalOpen(false);
      setMenuOpen(false);
    }
  });

  // 5. Copier le lien du pack & partager le site
  const copyPackBtn = document.getElementById("copy-pack-link");
  const shareSiteBtn = document.getElementById("share-site-btn");

  if (copyPackBtn) {
    copyPackBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(SITE_CONFIG.packWebUrl);
        copyPackBtn.textContent = "✓ Lien copié !";
        setTimeout(() => {
          copyPackBtn.textContent = "🔗 Copier le lien";
        }, 2200);
      } catch {
        window.prompt("Copiez le lien du produit :", SITE_CONFIG.packWebUrl);
      }
    });
  }

  if (shareSiteBtn) {
    shareSiteBtn.addEventListener("click", async () => {
      const shareUrl = window.location.href;
      const shareDesc =
        document.querySelector('meta[name="description"]')?.content || "";

      if (navigator.share) {
        try {
          await navigator.share({
            title: document.title,
            text: shareDesc,
            url: shareUrl,
          });
          return;
        } catch (err) {
          if (err instanceof DOMException && err.name === "AbortError") return;
        }
      }

      try {
        await navigator.clipboard.writeText(shareUrl);
        shareSiteBtn.textContent = "✓ Lien du site copié";
        setTimeout(() => {
          shareSiteBtn.textContent = "Partager le site";
        }, 2200);
      } catch {
        window.prompt("Copiez le lien du site :", shareUrl);
      }
    });
  }
});

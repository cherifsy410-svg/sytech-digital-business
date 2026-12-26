import {
  CATEGORIES,
  DOMAINS,
  FORMAT_FEATURES,
  PRODUCTS,
  TARGET_AUDIENCE,
  WEB_MODULES,
} from "./data.js";

function formatPrice(amount) {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} FCFA`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderFilters(container, activeCategory = "all") {
  if (!container) return;
  container.innerHTML = CATEGORIES.map(
    (cat) => `
      <button
        type="button"
        class="filter-btn ${cat.id === activeCategory ? "is-active" : ""}"
        data-category="${escapeHtml(cat.id)}"
        aria-pressed="${cat.id === activeCategory ? "true" : "false"}"
      >
        ${escapeHtml(cat.label)}
      </button>
    `
  ).join("");
}

export function renderProducts(container, category = "all") {
  if (!container) return;
  const filtered =
    category === "all"
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === category);

  container.innerHTML = filtered
    .map(
      (product) => `
        <article id="produit-${escapeHtml(product.id)}" class="product-card">
          <div class="product-cover">
            <img
              src="${escapeHtml(product.image)}"
              alt="${escapeHtml(product.imageAlt)}"
              loading="lazy"
              decoding="async"
            />
            <span class="product-badge">${escapeHtml(product.badge)}</span>
            <span class="product-type">E-BOOK</span>
          </div>
          <div class="product-body">
            <h3 class="product-title">${escapeHtml(product.titre)}</h3>
            <p class="product-subtitle">${escapeHtml(product.sousTitre)}</p>
            <p class="product-price" aria-label="Prix : ${escapeHtml(formatPrice(product.prix))}">
              ${escapeHtml(formatPrice(product.prix))}
            </p>
            <a
              href="${escapeHtml(product.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="product-buy"
              aria-label="Acheter maintenant : ${escapeHtml(product.titre)} — ${escapeHtml(formatPrice(product.prix))}"
            >
              ACHETER MAINTENANT
            </a>
            <p class="product-note">Paiement sécurisé sur Chariow • Accès immédiat</p>
            <p class="product-desc">${escapeHtml(product.description)}</p>
            <ul class="product-points">
              ${product.points
                .map(
                  (point) => `
                    <li>
                      <span class="check-dot" aria-hidden="true">✓</span>
                      <span>${escapeHtml(point)}</span>
                    </li>
                  `
                )
                .join("")}
            </ul>
          </div>
        </article>
      `
    )
    .join("");
}

export function renderDomains(container) {
  if (!container) return;
  container.innerHTML = DOMAINS.map(
    (domain) => `
      <a href="${escapeHtml(domain.lien)}" class="domain-card">
        <span class="domain-icon" aria-hidden="true">${escapeHtml(domain.icone)}</span>
        <h3 class="domain-title">${escapeHtml(domain.titre)}</h3>
        <p class="domain-desc">${escapeHtml(domain.description)}</p>
        <span class="domain-link">Voir la formation →</span>
      </a>
    `
  ).join("");
}

export function renderModules(container) {
  if (!container) return;
  container.innerHTML = WEB_MODULES.map(
    (mod) => `
      <div class="module-card">
        <div class="module-icon" aria-hidden="true">${escapeHtml(mod.icon)}</div>
        <h3 class="module-title">${escapeHtml(mod.title)}</h3>
        <p class="module-desc">${escapeHtml(mod.desc)}</p>
      </div>
    `
  ).join("");
}

export function renderAudience(container) {
  if (!container) return;
  container.innerHTML = TARGET_AUDIENCE.map(
    (item) => `
      <div class="audience-item">
        <span class="audience-icon" aria-hidden="true">${escapeHtml(item.icon)}</span>
        <div>
          <p class="font-bold">${escapeHtml(item.title)}</p>
          <p class="product-desc" style="margin-top: 0.2rem;">${escapeHtml(item.desc)}</p>
        </div>
      </div>
    `
  ).join("");
}

export function renderFormatFeatures(container) {
  if (!container) return;
  container.innerHTML = FORMAT_FEATURES.map(
    (feature) => `
      <li>
        <span class="check-dot" aria-hidden="true">✓</span>
        <span>${escapeHtml(feature)}</span>
      </li>
    `
  ).join("");
}

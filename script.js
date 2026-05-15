const floatingHeader = document.querySelector("#floatingHeader");
const siteNav = document.querySelector("#siteNav");
const firstFold = document.querySelector(".first-fold");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#navLinks");
const track = document.querySelector("[data-carousel-track]");
const prevButton = document.querySelector("[data-carousel-prev]");
const nextButton = document.querySelector("[data-carousel-next]");
const zoomPreview = document.querySelector("[data-zoom-preview]");
const zoomCards = document.querySelectorAll("[data-zoom-src]");
const catalogueModal = document.querySelector("#catalogueModal");
const callbackModal = document.querySelector("#callbackModal");
const modalForm = document.querySelector("[data-modal-form]");
const modalEmailInput = document.querySelector("[data-email-input]");
const modalSubmit = document.querySelector("[data-modal-submit]");
const openCatalogueButtons = document.querySelectorAll("[data-open-catalogue]");
const openCallbackButtons = document.querySelectorAll("[data-open-callback]");
const closeModalButtons = document.querySelectorAll("[data-close-modal]");
const inlineQuoteForm = document.querySelector("[data-inline-quote-form]");
const callbackForm = document.querySelector("[data-callback-form]");
const callbackFirstField = document.querySelector("[data-callback-first-field]");

function updateStickyHeader() {
  const triggerPoint = firstFold.offsetHeight - 120;
  const shouldShow = window.scrollY > triggerPoint;

  floatingHeader.classList.toggle("is-visible", shouldShow);
  siteNav.classList.toggle("is-lowered", shouldShow);
}

function closeMobileMenu() {
  navLinks.classList.remove("is-open");
  document.body.classList.remove("nav-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

function scrollCarousel(direction) {
  const card = track.querySelector(".product-card");
  const gap = 16;
  const cardWidth = card.getBoundingClientRect().width;

  track.scrollBy({
    left: direction * (cardWidth + gap),
    behavior: "smooth"
  });
}

function openModal(modal, focusTarget) {
  closeAllModals();
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  closeMobileMenu();
  window.setTimeout(() => focusTarget.focus(), 80);
}

function closeAllModals() {
  [catalogueModal, callbackModal].forEach((modal) => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  });
  document.body.classList.remove("modal-open");
}

function updateModalSubmitState() {
  modalSubmit.disabled = !modalEmailInput.validity.valid;
}

window.addEventListener("scroll", updateStickyHeader, { passive: true });
window.addEventListener("resize", updateStickyHeader);
updateStickyHeader();

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  document.body.classList.toggle("nav-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    closeMobileMenu();
  }
});

prevButton.addEventListener("click", () => scrollCarousel(-1));
nextButton.addEventListener("click", () => scrollCarousel(1));

openCatalogueButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    openModal(catalogueModal, modalEmailInput);
  });
});

openCallbackButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    openModal(callbackModal, callbackFirstField);
  });
});

closeModalButtons.forEach((button) => {
  button.addEventListener("click", closeAllModals);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeAllModals();
  }
});

modalEmailInput.addEventListener("input", updateModalSubmitState);
updateModalSubmitState();

modalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  closeAllModals();
});

inlineQuoteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  openModal(catalogueModal, modalEmailInput);
});

callbackForm.addEventListener("submit", (event) => {
  event.preventDefault();
  closeAllModals();
});

zoomCards.forEach((card) => {
  card.addEventListener("pointerenter", () => {
    zoomPreview.style.backgroundImage = `url("${card.dataset.zoomSrc}")`;
    zoomPreview.classList.add("is-active");
  });

  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    zoomPreview.style.backgroundPosition = `${x}% ${y}%`;
  });

  card.addEventListener("pointerleave", () => {
    zoomPreview.classList.remove("is-active");
    zoomPreview.style.backgroundImage = "";
    zoomPreview.style.backgroundPosition = "center";
  });
});

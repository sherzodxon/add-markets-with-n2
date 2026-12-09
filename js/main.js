const contentButton = document.getElementById("content");
const marketplaceLink = document.getElementById('marketplace');
const contentElement = document.getElementById("content-item");
const contactButton = document.getElementById("contact");
const contactElement = document.getElementById("contact-item");
contentButton.addEventListener("click", function () {
  marketplaceLink.classList.remove("header__item--active");
  contactButton.classList.remove("header__item--active");
  contactElement.classList.remove("header__item-element--active")

  contentButton.classList.toggle("header__item--active");
  contentElement.classList.toggle("header__item-element--active")
})
contactButton.addEventListener("click", function () {
  marketplaceLink.classList.remove("header__item--active");
  contentButton.classList.remove("header__item--active");
  contentElement.classList.remove("header__item-element--active");

  contactButton.classList.toggle("header__item--active");
  contactElement.classList.toggle("header__item-element--active")
})
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
const mailToggle = document.getElementById("mail-toggle");
const mobileContacts = document.getElementById("mobile-contacts");
burger.addEventListener("click", function () {
  mailToggle.classList.remove("header__round-button--open");
  mobileContacts.classList.remove("header__contacts--open");

  burger.classList.toggle("header__round-button--open");
  nav.classList.toggle("header__nav--open");
})
mailToggle.addEventListener("click", function () {
  burger.classList.remove("header__round-button--open");
  nav.classList.remove("header__nav--open");

  mailToggle.classList.toggle("header__round-button--open");
  mobileContacts.classList.toggle("header__contacts--open");
})

const modal = document.getElementById("repeated-call-modal");
const modalForm = document.getElementById("modal-form");
const modalButton = modalForm.querySelector(".modal__button");
function closeModal() {
  modal.classList.remove("modal--open", "modal--sent");
  document.body.style.overflow = "";
}
document.querySelectorAll(".js-modal-open").forEach(function (button) {
  button.addEventListener("click", function () {
    modal.classList.add("modal--open");
    document.body.style.overflow = "hidden";
  })
})
// click on the dark overlay (not the card) closes the popup
modal.addEventListener("click", function (event) {
  if (event.target === modal) closeModal();
})
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") closeModal();
})
modalForm.addEventListener("input", function () {
  modalButton.disabled = !modalForm.checkValidity();
})
modalForm.addEventListener("submit", function (event) {
  event.preventDefault();
  modalForm.reset();
  modalButton.disabled = true;
  modal.classList.add("modal--sent");
})

const advantageSlides = ["img/advantage__png.png", "img/advantage-two.png"];
const advantageImg = document.getElementById("advantage-img");
const advantageDots = document.querySelectorAll(".advantage__dot");
let advantageIndex = 0;
function showAdvantage(index) {
  advantageIndex = (index + advantageSlides.length) % advantageSlides.length;
  advantageImg.src = advantageSlides[advantageIndex];
  advantageDots.forEach(function (dot, i) {
    dot.classList.toggle("advantage__dot--active", i === advantageIndex);
  })
}
document.getElementById("advantage-prev").addEventListener("click", function () {
  showAdvantage(advantageIndex - 1);
})
document.getElementById("advantage-next").addEventListener("click", function () {
  showAdvantage(advantageIndex + 1);
})
advantageDots.forEach(function (dot, i) {
  dot.addEventListener("click", function () {
    showAdvantage(i);
  })
})

const contentButton = document.getElementById("content");
const marketplaceLink = document.getElementById('marketplace');
const itemElement = document.querySelector(".header__item-element")
contentButton.addEventListener("click",function(){
  marketplaceLink.classList.remove("header__item--active");
  contentButton.classList.toggle("header__item--active");
  itemElement.classList.toggle("header__item-element--active")
})
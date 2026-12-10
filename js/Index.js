import { ManageRoute } from "./Router.js";
document.addEventListener("DOMContentLoaded", ManageRoute);


let aNavsLink = document.querySelectorAll("nav a");
aNavsLink.forEach(function (element) {
  element.addEventListener("click", function (evt) {
    evt.preventDefault();
    history.pushState(undefined, undefined, element.getAttribute("href"));
    ManageRoute();
  });
});


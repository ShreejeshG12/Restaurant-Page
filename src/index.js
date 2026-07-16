import { createMenuPage } from "./menu.js";
import "./style.css"
import { contactPage } from "./contact.js";
import { createHomePage } from "./home.js";

const homeBtn = document.querySelector("#home");
const menuBtn = document.querySelector("#menu");
const contactBtn = document.querySelector("#contact");

menuBtn.addEventListener("click", () => {
    clearContent();
    createMenuPage();
});

contactBtn.addEventListener("click", () => {
    clearContent();
    contactPage();
})

homeBtn.addEventListener("click", () => {
    clearContent();
    createHomePage();
})



function clearContent() {
    const content = document.querySelector("#content");
    content.textContent = "";
};

createHomePage();
import { contactPage } from "./contact.js";

export function createHomePage() {
    const content = document.querySelector("#content");

    const welcome = document.createElement("h1");
    welcome.textContent = "Welcome!!!"

    const bodyMessage = document.createElement("div");
    bodyMessage.classList.add("welcomeText");
    bodyMessage.textContent = "Your local Nepalese Cuisine at your doorstep!"

    const opening = document.createElement("p");
    opening.textContent = "Opening Hours: 10 AM to 10 PM"

    const delivery = document.createElement("p");
    delivery.textContent = `For deliveries, `

    const contactLink = document.createElement("a");
    contactLink.textContent = "contact us directly"

    contactLink.href = "#"

    contactLink.addEventListener("click", (event) => {
        event.preventDefault();

        content.textContent = "";
        contactPage();
    });

    delivery.appendChild(contactLink);
    delivery.append(".");
    content.append(
        welcome,
        bodyMessage,
        delivery,
        opening
    );



}
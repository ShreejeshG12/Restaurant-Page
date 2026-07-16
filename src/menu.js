import { menuItems } from "./menuData.js";

export function createMenuPage() {
    const content = document.querySelector("#content");

    menuItems.forEach(section => {
        const category = document.createElement("h2");
        category.textContent = section.category;

        const description = document.createElement("p");
        description.textContent = section.description;

        const list = document.createElement("ul");

        section.items.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;

            list.appendChild(li);
        })

        content.append(
            category,
            description,
            list
        )

    })
};
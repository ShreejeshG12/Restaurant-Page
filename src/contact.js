export function contactPage() {
    const content = document.querySelector("#content")
    content.textContent = "Contact Us!"

    const holder = document.createElement("div");
    holder.classList.add("contentHolder");

    const phone = document.createElement("div");
    phone.textContent = "Phone (Toll-Free) : +1 111-111-1111"

    const email = document.createElement("div");
    email.textContent = "Email Us : testdummy@Myrestaurant.ca"

    const message = document.createElement("h1");
    message.textContent = "Send Us a Message!"

    const form = document.createElement("form");

    const nameLabel = document.createElement("label");
    nameLabel.htmlFor = "name";
    nameLabel.textContent = "Name: "


    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.id = "name";

    const emailLabel = document.createElement("label");
    emailLabel.htmlFor = "email";
    emailLabel.textContent = "Email : "


    const emailInput = document.createElement("input");
    emailInput.type = "email";
    emailInput.id = "email";

    const messageLabel = document.createElement("label");
    messageLabel.htmlFor = "message";
    messageLabel.textContent = "Message : "


    const messageInput = document.createElement("textarea");
    messageInput.id = "message";

    const submitBtn = document.createElement("button")
    submitBtn.textContent = "Send Away!";
    submitBtn.type = "submit";



    content.appendChild(holder)
    holder.append(
        phone,
        email,
        message,
        form
    )
    form.append(
        nameLabel,
        nameInput,
        emailLabel,
        emailInput,
        messageLabel,
        messageInput,
        submitBtn
    )
};
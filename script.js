const body = document.body;
const button = document.createElement("button");
button.textContent = "Toggle Dark Mode";
document.querySelector("header").appendChild(button);

button.addEventListener("click", () => {
    body.classList.toggle("dark");
});
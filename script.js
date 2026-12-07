// IMPORTANT: Replace this with the real store email before publishing.
const STORE_EMAIL = "YOUR-STORE-EMAIL@example.com";

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach(card => {
      card.style.display = category === "all" || card.dataset.category === category ? "" : "none";
    });
  });
});

document.querySelectorAll(".product-link").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("productField").value = link.dataset.product;
  });
});

document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  if (STORE_EMAIL.includes("YOUR-STORE-EMAIL")) {
    alert("Before using the enquiry form, replace YOUR-STORE-EMAIL@example.com in script.js with your store email.");
    return;
  }
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Aradhya Collections enquiry: " + (data.get("product") || "Template"));
  const body = encodeURIComponent(
    "Name: " + data.get("name") + "\nEmail: " + data.get("email") +
    "\nTemplate: " + data.get("product") + "\nMessage: " + data.get("message")
  );
  window.location.href = `mailto:${STORE_EMAIL}?subject=${subject}&body=${body}`;
});
document.getElementById("year").textContent = new Date().getFullYear();

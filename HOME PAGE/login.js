// ================= CAROUSEL =================
const track = document.getElementById("track");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let index = 0;
const visibleCards = 3;
const totalCards = document.querySelectorAll(".card").length;
const cardWidth = document.querySelector(".card").offsetWidth + 28;

nextBtn.addEventListener("click", () => {
  if (index < totalCards - visibleCards) {
    index += visibleCards;
    track.style.transform = `translateX(-${index * cardWidth}px)`;
  }
});

prevBtn.addEventListener("click", () => {
  if (index > 0) {
    index -= visibleCards;
    track.style.transform = `translateX(-${index * cardWidth}px)`;
  }
});

// ================= LOGOUT =================
function logout() {
  localStorage.removeItem('user'); 
  window.location.href = "login.html";
}

// ================= SIGNUP =================
function signup() {
  const first = document.getElementById("first").value.trim();
  const last = document.getElementById("last").value.trim();
  const email = document.getElementById("email").value.trim();
  const pass = document.getElementById("pass").value;
  const confirm = document.getElementById("confirm").value;
  const msg = document.getElementById("signup-msg");

  if (!first || !last || !email || !pass || !confirm) {
    msg.innerText = "Please fill all fields.";
    return;
  }

  if (pass !== confirm) {
    msg.innerText = "Passwords do not match.";
    return;
  }

  let accounts = JSON.parse(localStorage.getItem("accounts")) || [];
  const existing = accounts.find(acc => acc.email === email);
  if (existing) {
    msg.innerText = "Account with this email already exists.";
    return;
  }

  accounts.push({ first, last, email, pass });
  localStorage.setItem("accounts", JSON.stringify(accounts));

  msg.style.color = "green";
  msg.innerText = "Account created successfully! You can login now.";

  document.getElementById("first").value = "";
  document.getElementById("last").value = "";
  document.getElementById("email").value = "";
  document.getElementById("pass").value = "";
  document.getElementById("confirm").value = "";
}

// ================= LOGIN =================
function login() {
  const email = document.getElementById("login-email").value.trim();
  const pass = document.getElementById("login-password").value;
  const msg = document.getElementById("login-msg");

  if (!email || !pass) {
    msg.innerText = "Please fill all fields.";
    return;
  }

  let accounts = JSON.parse(localStorage.getItem("accounts")) || [];
  const user = accounts.find(acc => acc.email === email && acc.pass === pass);

  if (!user) {
    msg.innerText = "Invalid email or password.";
    return;
  }

  localStorage.setItem("user", JSON.stringify(user));
  window.location.href = "home.html";
}

// ================= CHECK LOGIN STATUS =================
window.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user && window.location.pathname.includes("index.html")) {
    window.location.href = "login.html";
  }
});

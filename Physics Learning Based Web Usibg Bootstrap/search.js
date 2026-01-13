const btn = document.getElementById("searchBtn");
const box = document.getElementById("searchBox");
const input = box.querySelector("input");

btn.addEventListener("click", function () {
  // শুধু show করো, hide করো না
  box.style.display = "block";
  input.focus(); // ইনপুটে ফোকাস যাবে
});

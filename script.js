// script.js
document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = this.querySelector("input[type='text']").value.trim();
  const phone = this.querySelector("input[type='tel']").value.trim();
  const message = this.querySelector("textarea").value.trim();

  if (!name || !phone || !message) {
    alert("Please fill out all fields.");
    return;
  }

  alert("Thanks. Sea Bees will contact you soon.");
  this.reset();
});
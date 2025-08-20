document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("fullname").value;
  alert(`Thanks for registering, ${name}! We'll see you at the event.`);
  this.reset();
});

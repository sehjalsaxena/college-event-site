document.addEventListener("DOMContentLoaded", function () {
  var eventDate = new Date("2026-11-20T10:00:00");
  var el = document.getElementById("countdown");
  var days = Math.ceil((eventDate - new Date()) / 86400000);
  el.textContent = days > 0 ? days + " days to go" : "The event has taken place. Thank you for joining!";

  document.getElementById("regForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("name").value;
    document.getElementById("formMsg").textContent = "Thank you, " + name + ". Your registration is recorded locally.";
  });
});

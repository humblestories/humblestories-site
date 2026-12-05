/* Newsletter sign-up: sends the address to Kit (form 10270072) without leaving the page. */
(function () {
  var form = document.getElementById("signup");
  if (!form) return;
  var input = form.querySelector('input[type="email"]');
  var button = form.querySelector("button");
  var msg = document.getElementById("form-msg");
  var done = "Thank you. Please check your inbox and click the link to confirm.";
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = input.value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      msg.textContent = "Please enter a full email address, like name@example.com.";
      input.focus();
      return;
    }
    button.disabled = true;
    msg.textContent = "Sending…";
    var data = new FormData();
    data.append("email_address", email);
    fetch(form.action, { method: "POST", body: data, headers: { Accept: "application/json" } })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (res && res.status === "success") {
          form.hidden = true;
          msg.textContent = done;
        } else {
          var m = res && res.errors && res.errors.messages && res.errors.messages[0];
          msg.textContent = m || "That didn't go through. Please check the address and try again.";
          button.disabled = false;
        }
      })
      .catch(function () {
        // If the browser blocks the background request, send the form the ordinary way.
        form.submit();
      });
  });
})();

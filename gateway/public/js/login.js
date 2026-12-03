const el = (id) => document.getElementById(id);

async function send(path) {
  const res = await fetch("/api/auth/" + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: el("username").value, password: el("password").value })
  });
  const data = await res.json();
  if (!res.ok) {
    el("message").textContent = data.error;
  } else if (path === "login") {
    window.location.href = "index.html";
  } else {
    el("confirmBox").hidden = true;
    el("password").value = "";
    el("confirm").value = "";
    el("message").textContent = "Account created successfully. Please log in.";
  }
}

function register() {
  // First click only shows the confirm password box
  if (el("confirmBox").hidden) {
    el("confirmBox").hidden = false;
    el("message").textContent = "Confirm your password, then click Create account again.";
    el("confirm").focus();
    return;
  }
  if (el("password").value !== el("confirm").value) {
    el("message").textContent = "Passwords do not match.";
    return;
  }
  send("register");
}

function login() {
  el("confirmBox").hidden = true;
  send("login");
}

el("login").addEventListener("click", login);
el("register").addEventListener("click", register);
el("password").addEventListener("keydown", (e) => {
  if (e.key === "Enter") login();
});
el("confirm").addEventListener("keydown", (e) => {
  if (e.key === "Enter") register();
});
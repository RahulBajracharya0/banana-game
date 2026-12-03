
const el = (id) => document.getElementById(id);

function showMessage(text, success) {
  el("message").textContent = text;
  el("message").style.color = success ? "green" : ""; 
}


function setMode(creating) {
  el("confirmBox").hidden = !creating;
  el("confirm").value = "";
  el("login").textContent = creating ? "Back to log in" : "Log in";
  showMessage("");
}

async function send(path) {
  const res = await fetch("/api/auth/" + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: el("username").value, password: el("password").value })
  });
  const data = await res.json();
  if (!res.ok) {
    showMessage(data.error);
  } else if (path === "login") {
    window.location.href = "index.html";
  } else {
    setMode(false);
    el("password").value = "";
    showMessage("Account created successfully. Please log in.", true);
  }
}

function register() {
  if (el("confirmBox").hidden) {
    setMode(true);
    el("confirm").focus();
  } else if (el("password").value !== el("confirm").value) {
    showMessage("Passwords do not match.");
  } else {
    send("register");
  }
}

function login() {
  if (!el("confirmBox").hidden) {
    setMode(false);
  } else {
    send("login");
  }
}

el("login").addEventListener("click", login);
el("register").addEventListener("click", register);
el("password").addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  if (el("confirmBox").hidden) login();
  else register();
});
el("confirm").addEventListener("keydown", (e) => {
  if (e.key === "Enter") register();
});
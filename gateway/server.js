const path = require("path");
const express = require("express");
const session = require("express-session");

const AUTH = "http://127.0.0.1:3001";
const GAME = "http://127.0.0.1:3002";
const SCORE = "http://127.0.0.1:3003";

const app = express();
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || "dev-only-secret-change-me",
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 }
}));
app.use(express.static(path.join(__dirname, "public")));

function requireLogin(req, res, next) {
  if (!req.session.userId) return res.status(401).json({ error: "Please log in" });
  next();
}

// Send a request to a service and return its answer
async function call(url, req) {
  const headers = { "content-type": "application/json" };
  if (req.session.userId) {
    headers["x-user-id"] = String(req.session.userId);
    headers["x-username"] = encodeURIComponent(req.session.username);
  }
  const body = req.method === "POST" ? JSON.stringify(req.body || {}) : undefined;
  try {
    const r = await fetch(url, { method: req.method, headers, body });
    return { status: r.status, data: await r.json() };
  } catch (err) {
    return { status: 502, data: { error: "Service unavailable" } };
  }
}

const forward = (url) => async (req, res) => {
  const { status, data } = await call(url, req);
  res.status(status).json(data);
};

// Register and login: ask auth-service, then save the session here
const signIn = (url) => async (req, res) => {
  const { status, data } = await call(url, req);
  if (status !== 200) return res.status(status).json(data);
  req.session.userId = data.id;
  req.session.username = data.username;
  res.json({ ok: true });
};


app.post("/api/auth/register", forward(AUTH + "/register"));
app.post("/api/auth/login", signIn(AUTH + "/login"));
app.post("/api/auth/logout", (req, res) => req.session.destroy(() => res.json({ ok: true })));
app.get("/api/auth/me", requireLogin, (req, res) => res.json({ username: req.session.username }));

app.get("/api/puzzle", requireLogin, forward(GAME + "/"));
app.post("/api/scores", requireLogin, forward(SCORE + "/"));
app.get("/api/scores/leaderboard", forward(SCORE + "/leaderboard"));
app.get("/api/scores/me", requireLogin, forward(SCORE + "/me"));

app.listen(3000, () => console.log("gateway on http://localhost:3000"));
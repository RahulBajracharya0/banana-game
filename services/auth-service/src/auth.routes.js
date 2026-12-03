const express = require("express");
const bcrypt = require("bcrypt");
const users = require("./userModel");

const router = express.Router();
const SALT_ROUNDS = 10;

router.post("/register", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password || password.length < 6) {
    return res.status(400).json({ error: "Username and a password of 6+ characters required" });
  }
  if (users.findByUsername(username)) {
    return res.status(409).json({ error: "Username already taken" });
  }
  const hash = await bcrypt.hash(password, SALT_ROUNDS);
  const id = users.create(username, hash);
  res.json({ id: Number(id), username });
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = users.findByUsername(username);
  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return res.status(401).json({ error: "Wrong username or password" });
  }
  res.json({ id: user.id, username: user.username });
});

module.exports = router;
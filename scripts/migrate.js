const path = require("path");
const Database = require("better-sqlite3");
const authDb = require("../services/auth-service/src/database");
const scoreDb = require("../services/score-service/src/database");

const old = new Database(path.join(__dirname, "..", "data", "game.db"), { readonly: true });

const addUser = authDb.prepare("INSERT INTO users VALUES (@id, @username, @password_hash)");
old.prepare("SELECT * FROM users").all().forEach((u) => addUser.run(u));

const addScore = scoreDb.prepare("INSERT INTO scores VALUES (@id, @user_id, @username, @score, @played_at)");
old.prepare("SELECT s.*, u.username FROM scores s JOIN users u ON u.id = s.user_id").all().forEach((s) => addScore.run(s));

console.log("Migration done");
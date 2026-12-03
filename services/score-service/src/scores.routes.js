const express = require("express");
const scores = require("./scoreModel");

const router = express.Router();

// The gateway sends the logged-in user in these headers
function requireUser(req, res, next) {
  req.userId = Number(req.get("x-user-id"));
  req.username = decodeURIComponent(req.get("x-username") || "");
  if (!req.userId) return res.status(401).json({ error: "Please log in" });
  next();
}

router.post("/", requireUser, (req, res) => {
  const score = Number(req.body.score);
  if (!Number.isInteger(score) || score < 0) {
    return res.status(400).json({ error: "Invalid score" });
  }
  const previousBest = scores.statsFor(req.userId).best;
  scores.save(req.userId, req.username, score);
  const isNewBest = score > 0 && (previousBest === null || score > previousBest);
  res.json({ ok: true, isNewBest, best: isNewBest ? score : previousBest, rank: scores.rankFor(req.userId) });
});

router.get("/leaderboard", (req, res) => {
  res.json(scores.topScores(5));
});

router.get("/me", requireUser, (req, res) => {
  const { best, games } = scores.statsFor(req.userId);
  res.json({ best: best || 0, games, rank: scores.rankFor(req.userId), recent: scores.recentFor(req.userId, 5) });
});

module.exports = router;
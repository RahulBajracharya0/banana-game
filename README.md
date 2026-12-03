# Banana Game

A web game where you solve banana equation puzzles. Each banana hides a digit, and you type the digit that makes every equation true.

Built with Node.js, Express and SQLite as microservices, for CIS046-3 Software for Enterprise.

## Features

- Puzzles from the Banana API
- Register, log in and log out (bcrypt password hashing, session cookie)
- 10 points per correct answer, plus a streak bonus
- 3 lives and 3 hints per game (2 points each)
- Top 5 leaderboard, personal best, rank and last 5 games
- On-screen number pad and keyboard support

## Architecture

```
Browser -> gateway :3000 -+- auth-service  :3001 -> data/auth.db
                          +- game-service  :3002 -> Banana API
                          +- score-service :3003 -> data/scores.db
```

| Service | Job |
|---|---|
| gateway | Serves the frontend, manages sessions, forwards requests |
| auth-service | Registers users and checks passwords |
| game-service | Gets puzzles from the Banana API |
| score-service | Saves scores and builds the leaderboard |

Services communicate using HTTP and JSON. Auth and score each have their own database.

## Run it

1. Install a recent version of Node.js.
2. `npm install`
3. `npm start`
4. Open http://localhost:3000/login.html

If you have data from the old `data/game.db`, run `npm run migrate` once, before first starting the app.

## API (through the gateway)

| Method and path | Login needed |
|---|---|
| `POST /api/auth/register` | No |
| `POST /api/auth/login` | No |
| `POST /api/auth/logout` | No |
| `GET /api/auth/me` | Yes |
| `GET /api/puzzle` | Yes |
| `POST /api/scores` | Yes |
| `GET /api/scores/leaderboard` | No |
| `GET /api/scores/me` | Yes |

## Assignment themes

| Theme | Where to look |
|---|---|
| Version control | Git history and feature branches |
| Event-driven programming | `gateway/public/js/` |
| Interoperability | `services/game-service/src/bananaApi.js`, `gateway/server.js` |
| Virtual identity | `services/auth-service/`, sessions in `gateway/server.js` |

## Known limits

- The browser calculates the score and receives the solution, so a player could cheat.
- Sessions are kept in memory and are lost on restart.
- Services trust the user headers sent by the gateway, so they listen only on 127.0.0.1.
- All services share one `package.json` and run on one machine.
- The session cookie needs `secure` when hosted over HTTPS.

## Credits

- Banana API by Marc Conrad: https://marcconrad.com/uob/banana/doc.php
- Express, express-session, bcrypt, better-sqlite3
- Code written with help from Claude (Anthropic) and adapted by me.
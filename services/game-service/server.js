const express = require("express");
const config = require("./src/config");
const gameRoutes = require("./src/game.routes");

const app = express();
app.use("/", gameRoutes);
app.listen(config.port, "127.0.0.1", () => console.log("game-service on " + config.port));
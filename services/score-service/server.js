const express = require("express");
const scoreRoutes = require("./src/scores.routes");

const app = express();
app.use(express.json());
app.use("/", scoreRoutes);
app.listen(3003, "127.0.0.1", () => console.log("score-service on 3003"));
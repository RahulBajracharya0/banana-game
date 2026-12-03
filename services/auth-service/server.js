const express = require("express");
const authRoutes = require("./src/auth.routes");

const app = express();
app.use(express.json());
app.use("/", authRoutes);
app.listen(3001, "127.0.0.1", () => console.log("auth-service on 3001"));
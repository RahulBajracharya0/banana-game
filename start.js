const { fork } = require("child_process");

["auth-service", "game-service", "score-service"].forEach((name) =>
  fork(__dirname + "/services/" + name + "/server.js")
);
fork(__dirname + "/gateway/server.js");
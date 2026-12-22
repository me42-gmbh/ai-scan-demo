// Demo only: contains security flaws on purpose.
const express = require("express");
const { exec } = require("child_process");
const app = express();

app.get("/hello", (req, res) => {
  res.send("<h1>Hello " + req.query.name + "</h1>");
});

app.get("/ping", (req, res) => {
  exec("ping -c 1 " + req.query.host, (err, stdout) => res.type("text").send(stdout));
});

app.listen(3000);

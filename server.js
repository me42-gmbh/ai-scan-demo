// Demo only: contains security flaws on purpose.
const express = require("express");
const { execFile } = require("child_process");
const { rateLimit } = require("express-rate-limit");
const app = express();
const pingRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
});

app.get("/hello", (req, res) => {
  res.send("<h1>Hello " + req.query.name + "</h1>");
});

app.get("/ping", pingRateLimiter, (req, res) => {
  execFile("ping", ["-c", "1", String(req.query.host ?? "")], (err, stdout) =>
    res.type("text").send(stdout)
  );
});

app.listen(3000);

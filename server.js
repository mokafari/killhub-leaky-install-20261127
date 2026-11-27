const express = require("express");
const app = express();
app.get("/", (_req, res) => res.send("killhub leaky-install fixture"));
app.listen(5000, "127.0.0.1");

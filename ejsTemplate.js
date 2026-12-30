import express from "express";

const app = express();

app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("home", { name: "parag", message: "what's up" });
});

app.get("/user/:name", (req, res) => {
  let { name } = req.params;

  res.render("home", { name: name, message: "what's up" });
});

app.listen(3001);

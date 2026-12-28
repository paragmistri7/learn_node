import express from "express";
import path from "path";

const app = express();

//Middleware
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.sendFile(path.join(import.meta.dirname, "pages", "home.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(import.meta.dirname, "pages", "login.html"));
});

app.post("/submit", (req, res) => {
  res.sendFile(path.join(import.meta.dirname, "pages", "submit.html"));

  console.log("<<<bbbb", req.body, req);
});

app.use((req, res) => {
  console.log("<<<<eeeee", res);
  res.sendFile(path.join(import.meta.dirname, "pages", "error.html"));
});

app.listen(3001, () => console.log("<<<< server start"));

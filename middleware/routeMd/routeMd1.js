import express from "express";
import router from "./route.js";
const app = express();

app.use((req, res, next) => {
  console.log("<<<common", req.url);
  next();
});

app.use("/login", router);

app.get("/", (req, res) => {
  res.send("<h1> This is a home page </h1>");
});

app.get("/user", (req, res) => {
  res.send("<h1> This is a User page </h1>");
});

app.listen(3001, () => console.log("<<<server started"));

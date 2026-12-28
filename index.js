// import axios from "axios";
// // const axios = require("axios");

// let url = "https://jsonplaceholder.typicode.com/users";
// axios
//   .get(url)
//   .then((res) => {
//     console.log(res.data);
//   })
//   .catch((err) => {
//     console.log(err);
//   });

import express from "express";
import path from "path";
const app = express();

app.use(express.static("public"));

console.log("<<< ~ index.js:24 ~ import.meta.dirname : ", import.meta.dirname);

app.get("/style.css", (req, res) => {
  res.sendFile(path.join(import.meta.dirname, "style.css"));
});

app.get("/home.css", (req, res) => {
  res.sendFile(path.join(import.meta.dirname, "home.css"));
});

app.get("/", (req, res) => {
  res.sendFile(path.join(import.meta.dirname, "index.html"));
});
app.listen(3001, () => console.log("<<<server start 3001"));

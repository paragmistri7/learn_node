import express from "express";
const app = express();

const custMidd1 = (req, res, next) => {
  let { age } = req.query;
  // u can write condition here
  console.log("<<< custMidd1  ", age, req.url);
  next();
};

const custMidd2 = (req, res, next) => {
  console.log("<<< custMidd2  ", req.url);
  next();
};

app.use((req, res, next) => {
  console.log("<<<common", req.url);
  next();
});

app.get("/", (req, res) => {
  res.send("<h1> This is a home page </h1>");
});

app.get("/login", custMidd1, (req, res) => {
  res.send("<h1> This is a Login page </h1>");
});

app.get("/user", custMidd1, custMidd2, (req, res) => {
  res.send("<h1> This is a User page </h1>");
});

app.get("/admin", custMidd2, (req, res) => {
  res.send("<h1> This is a User page </h1>");
});

app.listen(3001, () => console.log("<<<server started"));

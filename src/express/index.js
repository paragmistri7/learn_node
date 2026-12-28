import express from "express";

// const express = require("express");
const app = express();

app.get("/", (req, res) => {
  console.log("req , res", req, res);
  res.send("This is a Home Page");
});

app.get("/about", (req, res) => {
  console.log("req , res", req, res);
  res.send("This is a About Page");
});

app.listen(3001, () => {
  console.log("<<<<<<< server started at 3001 >>>>>>>>");
});

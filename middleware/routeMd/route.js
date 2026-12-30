import express from "express";

const router = express.Router();

router.use((req, res, next) => {
  console.log("<<<common 2 ", req.url);
  next();
});

router.get("/", (req, res) => {
  res.send("<h1> This is Login Page </h1>");
});

router.get("/profile", (req, res) => {
  res.send("<h1> This is Profile Page </h1>");
});

router.get("/setting", (req, res) => {
  res.send("<h1> This is Setting Page </h1>");
});

export default router;

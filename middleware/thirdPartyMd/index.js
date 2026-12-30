import express from "express";
import { rateLimit } from "express-rate-limit";
import cors from "cors";
import morgan from "morgan";
import path from "path";

const app = express();
const port = 3001;

app.use(morgan("dev"));

console.log(path.join(import.meta.dirname, "..", "..", "public", "built.html"));

let limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  limit: 5, // Maximum 5 requests
  message: {
    success: false,
    message: "Too many requests. Please try again after 1 minute.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.get("/", (req, res) => {
  res.sendFile(
    path.join(import.meta.dirname, "..", "..", "public", "built.html"),
  );
});

// Rate limit implement in  Only login route
app.post("/submit", limiter, (req, res) => {
  res.send("Login API Called");
});

app.listen(port, () => console.log("<<<< built in Md  "));

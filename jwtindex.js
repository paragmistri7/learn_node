import express from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import path from "path";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let user = {
  id: 101,
  username: "parag",
  password: 123,
};

app.get("/", (req, res) => {
  res.sendFile(path.join(import.meta.dirname, "public", "session.html"));
});

app.post("/submit", (req, res) => {
  const { username, password } = req.body;

  console.log(
    "<<< ~ index.js:18 ~ username, password : ",
    username,
    password,
    process.env.JWT_SECRET,
  );

  if (
    user.username === username &&
    String(user.password) === String(password)
  ) {
    let token = jwt.sign(user, process.env.JWT_SECRET, { expiresIn: "15m" });

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 15 * 60 * 1000, // 15 minutes
    });
    return res.redirect("/dashboard");
    // res.status(200).json({
    //   success: true,
    //   message: "Login successful",
    //   token,
    // });
  } else {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });
  }
});

app.get("/dashboard", (req, res) => {
  const token =
    req.cookies.token ||
    (req.headers.authorization?.startsWith("Bearer ")
      ? req.headers.authorization.split(" ")[1]
      : null);

  console.log("<<< ~ jwtindex.js:67 ~ token : ", token);

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Token missing",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("<<< decoded:", decoded);

    res.status(200).json({
      success: true,
      message: "Welcome to Dashboard",
      user: decoded,
    });
  } catch (error) {
    console.log("<<< jwt error:", error.message);
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
});

app.listen(3001);

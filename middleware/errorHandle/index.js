import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("This Is a Home Page");
});

app.get("/fail", (req, res, next) => {
  let err = new Error("Something went to wrong");
  err.status = 500;
  next(err);
});

app.use((err, req, res, next) => {
  console.log("<<< ~ index.js:7 ~ err : ", err);

  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

app.listen(3001, () =>
  console.log("<<<< server error handle ////////////3001"),
);

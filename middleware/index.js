import express from "express";

const app = express();

function logger(req, res, next) {
  console.log("<<<logger", req.url, req.method);
  next();
}

app.use("/dash", (req, res, next) => {
  console.log("<<<get dash", req.url, req.method);
  next();
});
app.use(logger);

app.get("/admin", (req, res) => {
  console.log("<<<get req", req.url, req.method);

  res.send("This Is a Admin Page");
});

app.get("/dash", (req, res) => {
  res.send("This Is a Dashboard Page");
});

app.listen(3001, () => console.log("<<<< server started ////////////3001"));

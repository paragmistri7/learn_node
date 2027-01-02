import express from "express";
import router from "./routes/userRoute.js";
import dbConnect from "./config/db.js";
import imageRouter from "./routes/userRouteImage.js";
import mailRouter from "./routes/mailRoute.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");

app.use("/", router);
app.use("/img", imageRouter);
app.use("/mail", mailRouter);
app.use("/uploads", express.static("uploads"));

app.listen(3001, () => {
  try {
    dbConnect();
    console.log("<<<servert started , at  3001");
  } catch (error) {
    console.log("<<< ~ app.js:18 ~ error : ", error);
  }
});

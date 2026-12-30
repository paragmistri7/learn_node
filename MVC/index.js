import express from "express";
import useRouter from "./routes/homeRoute.js";

const app = express();

app.set("view engine", "ejs");

app.get("/", useRouter);

app.listen(3001);

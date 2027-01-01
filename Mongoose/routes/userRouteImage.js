import { Router } from "express";
import multer from "multer";
import fs from "fs";
import {
  allImageData,
  deleteImageData,
  postImageData,
} from "../controllers/imageControll.js";

let router = Router();
let uploadDir = "uploads";

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

let upload = multer({ storage });

router.get("/", async (req, res) => {
  res.render("multer");
});

router.get("/allImg", async (req, res) => {
  const data = await allImageData();
  res.render("allImage", { data });
});

router.post("/submitImg", upload.single("profile"), postImageData);

router.get("/delete/:id", deleteImageData);

export default router;

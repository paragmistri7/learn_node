import { Router } from "express";
import { postMailData } from "../controllers/mailControll.js";

let router = Router();

//sen mail
router.get("/", async (req, res) => {
  res.render("mail");
});

router.post("/submit", postMailData);

export default router;

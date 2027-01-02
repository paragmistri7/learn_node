import { Router } from "express";
import {
  deleteUserData,
  getUserData,
  postUserData,
  updateUserData,
} from "../controllers/userControll.js";

let router = Router();

router.get("/", async (req, res) => {
  const data = await getUserData();
  res.render("allData", { data });
});

router.get("/add", async (req, res) => {
  res.render("index");
});

router.get("/edit/:id", async (req, res) => {
  let { id } = req.params;

  const data = await getUserData();

  let findUser = data.find((item) => item._id == id);

  res.render("update", { data: findUser });
});

// router.get("/user", getUserData);

router.post("/submit", postUserData);

// for update, post method use insted of put ,HTML not support PUT
// router.put("/submit/:id", updateUserData);
router.post("/submit/:id", updateUserData);

// for delete, get method use insted of delete ,HTML not support DELETE
router.get("/delete/:id", deleteUserData);

//sen mail
router.get("/mail", async (req, res) => {
  res.render("mail");
});

export default router;

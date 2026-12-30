import express from "express";
import { getUsers } from "../controllers/useController.js";

const router = express.Router();

router.use("/", getUsers);

export default router;

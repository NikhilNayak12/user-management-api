import express from "express";
import {createUser, getUsers, updateUser, deleteUser, getUserByID} from "../controllers/user.controller.js";
import { checkAuth, validateUserId } from "../middlewares/auth.js";

const router = express.Router();

router.get("/",checkAuth, getUsers);
router.get("/getID",getUserByID);
router.post("/",createUser);
router.put("/:id",validateUserId, updateUser);
router.delete("/:id",deleteUser);

export default router;
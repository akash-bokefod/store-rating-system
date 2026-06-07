import express from "express";
import {
  signupUser,
  loginUser,
  logoutUser,
  getMe,
  adminCreateUser,
  updatePassword,
} from "../controllers/auth.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.js";
import { loginSchema, signupSchema, updatePasswordSchema } from "../validations/auth.validation.js";
import { isAdmin } from "../middleware/roleCheck.js";


const router = express.Router();

router.post("/signup",validate(signupSchema),signupUser);
router.post("/login",validate(loginSchema), loginUser);
router.post("/admin/create-user",authMiddleware,isAdmin,adminCreateUser);
router.post("/logout", logoutUser);
router.get("/me", authMiddleware, getMe);
router.put("/update-password",authMiddleware,validate(updatePasswordSchema),updatePassword);

export default router;
// routes/owner.routes.js

import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import { isOwner } from "../middleware/roleCheck.js";
import { getOwnerDashboard } from "../controllers/owner.controller.js";

const router = express.Router();

router.get(
  "/dashboard",
  authMiddleware,
  isOwner,
  getOwnerDashboard
);

export default router;
import express from "express";
import {
  submitRating,
  getStoreRatings,
} from "../controllers/rating.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import { isUser } from "../middleware/roleCheck.js";

const router = express.Router();

router.post("/", authMiddleware,isUser,submitRating);
router.get("/store/:storeId", authMiddleware, getStoreRatings);

export default router;
import express from "express";
import {
  addStore,
  getAllStores,
} from "../controllers/store.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/roleCheck.js";
import { validate } from "../middleware/validate.js";
import { storeSchema } from "../validations/store.validation.js";


const router = express.Router();


router.post("/", authMiddleware, validate(storeSchema),isAdmin, addStore);
router.get("/",authMiddleware, getAllStores);



export default router;
import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import { isAdmin } from "../middleware/roleCheck.js";

import {
  getAdminDashboard,
  getAllUsers,
  getAllStores,
  getUserById,
  getStoreById,
} from "../controllers/admin.controller.js";

const router = express.Router();

// Dashboard
router.get(
  "/dashboard",
  authMiddleware,
  isAdmin,
  getAdminDashboard
);

// Users list + filters
router.get(
  "/users",
  authMiddleware,
  isAdmin,
  getAllUsers
);

//User details
router.get(
  "/users/:id",
  authMiddleware,
  isAdmin,
  getUserById
);

// Stores list + ratings
router.get(
  "/stores",
  authMiddleware,
  isAdmin,
  getAllStores
);

router.get(
  "/store/:id",
  authMiddleware,
  isAdmin,
  getStoreById
);



export default router;
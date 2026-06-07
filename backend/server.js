import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/db.js";
import authRouter from './routes/auth.route.js';
import storeRouter from './routes/store.route.js';
import ratingRouter from './routes/rating.route.js';
import ownerRouter from './routes/owner.route.js';
import adminRoute from './routes/admin.route.js';
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.get("/", (req, res) => {
  res.send("Store Rating API Running");
});

app.use('/api/auth',authRouter);
app.use('/api/store',storeRouter);
app.use('/api/rating',ratingRouter);
app.use('/api/owner',ownerRouter);
app.use('/api/admin',adminRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
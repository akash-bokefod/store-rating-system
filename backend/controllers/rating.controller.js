import db from "../config/db.js";
import {
  sendResponceError,
  sendResponceSuccess,
} from "../functions/sendResponce.js";

// Submit or Update Rating
export const submitRating = async (req, res) => {
  try {
    if(!req.body){
        return sendResponceError(res,400,"filelds are require");
    }
    const { store_id, rating } = req.body;
    const user_id = req.user.id;

    // rating validation
    if (rating < 1 || rating > 5) {
      return sendResponceError(
        res,
        400,
        "Rating must be between 1 and 5"
      );
    }

    // store exists?
    const [store] = await db.query(
      "SELECT id FROM stores WHERE id = ?",
      [store_id]
    );

    if (store.length === 0) {
      return sendResponceError(res, 404, "Store not found");
    }

    // already rated?
    const [existingRating] = await db.query(
      "SELECT * FROM ratings WHERE user_id = ? AND store_id = ?",
      [user_id, store_id]
    );

    // update rating
    if (existingRating.length > 0) {
      await db.query(
        "UPDATE ratings SET rating = ? WHERE user_id = ? AND store_id = ?",
        [rating, user_id, store_id]
      );

      return sendResponceSuccess(
        res,
        200,
        "Rating updated successfully"
      );
    }

    // insert rating
    await db.query(
      "INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)",
      [user_id, store_id, rating]
    );

    return sendResponceSuccess(
      res,
      201,
      "Rating submitted successfully"
    );
  } catch (error) {
    console.log(error);
    return sendResponceError(res, 500, "Internal Server Error");
  }
};

export const getStoreRatings = async (req, res) => {
  try {
    const { storeId } = req.params;

    const [ratings] = await db.query(
      `
      SELECT
        r.id,
        r.rating,
        u.id AS user_id,
        u.name
      FROM ratings r
      JOIN users u ON r.user_id = u.id
      WHERE r.store_id = ?
      `,
      [storeId]
    );

    const [avgData] = await db.query(
      `
      SELECT AVG(rating) AS average_rating
      FROM ratings
      WHERE store_id = ?
      `,
      [storeId]
    );

    return sendResponceSuccess(
      res,
      200,
      "Store ratings fetched successfully",
      {
        averageRating:
          Number(avgData[0].average_rating || 0).toFixed(1),
        ratings,
      }
    );
  } catch (error) {
    console.log(error);
    return sendResponceError(res, 500, "Internal Server Error");
  }
};
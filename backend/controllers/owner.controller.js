import db from "../config/db.js";
import {
  sendResponceError,
  sendResponceSuccess,
} from "../functions/sendResponce.js";

export const getOwnerDashboard = async (req, res) => {
  try {
    const ownerId = req.user.id;
    console.log(ownerId);

    // find owner's store
    const [store] = await db.query(
      "SELECT * FROM stores WHERE owner_id = ?",
      [ownerId]
    );

    if (store.length === 0) {
      return sendResponceError(
        res,
        404,
        "No store found for this owner"
      );
    }

    const storeId = store[0].id;

    // average rating
    const [avgRating] = await db.query(
      `
      SELECT AVG(rating) AS averageRating
      FROM ratings
      WHERE store_id = ?
      `,
      [storeId]
    );

    // users who rated
    const [users] = await db.query(
      `
      SELECT
        u.id,
        u.name,
        u.email,
        r.rating
      FROM ratings r
      JOIN users u
      ON r.user_id = u.id
      WHERE r.store_id = ?
      `,
      [storeId]
    );

    return sendResponceSuccess(
      res,
      200,
      "Owner dashboard fetched successfully",
      {
        store: store[0],
        averageRating:
          Number(avgRating[0].averageRating || 0).toFixed(1),
        ratedUsers: users,
      }
    );
  } catch (error) {
    console.log(error);
    return sendResponceError(
      res,
      500,
      "Internal Server Error"
    );
  }
};
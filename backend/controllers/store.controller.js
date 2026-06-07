import db from "../config/db.js";
import { sendResponceError, sendResponceSuccess } from "../functions/sendResponce.js";

export const addStore = async (req, res) => {
  try {
    const { name, address, email, owner_id } = req.body;

    const [result] = await db.query(
      "INSERT INTO stores (name, address, email, owner_id) VALUES (?, ?, ?, ?)",
      [name, address, email, owner_id]
    );

    return sendResponceSuccess(res, 201, "Store created successfully", {
      storeId: result.insertId,
      name,
      address,
    });

  } catch (error) {
    return sendResponceError(res, 500, "DB Error");
  }
};

export const getAllStores = async (req, res) => {
  try {
    const userId = req.user?.id;
    console.log(userId);
    const { search } = req.query;

    let query = `
      SELECT
        s.id,
        s.name,
        s.address,
        ROUND(AVG(r.rating),1) AS overallRating,

        (
          SELECT rating
          FROM ratings
          WHERE store_id = s.id
          AND user_id = ?
          LIMIT 1
        ) AS userSubmittedRating

      FROM stores s
      LEFT JOIN ratings r
      ON s.id = r.store_id
    `;

    const values = [userId];

    if (search) {
      query += `
        WHERE s.name LIKE ?
        OR s.address LIKE ?
      `;

      values.push(
        `%${search}%`,
        `%${search}%`
      );
    }

    query += `
      GROUP BY
        s.id,
        s.name,
        s.address
    `;

    const [rows] = await db.query(query, values);

    return sendResponceSuccess(
      res,
      200,
      "Stores fetched",
      rows
    );

  } catch (error) {
    console.log(error);

    return sendResponceError(
      res,
      500,
      "DB Error"
    );
  }
};


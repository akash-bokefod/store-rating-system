import db from "../config/db.js";
import {
  sendResponceError,
  sendResponceSuccess,
} from "../functions/sendResponce.js";

export const getAdminDashboard = async (req, res) => {
  try {
    const [users] = await db.query(
      "SELECT COUNT(*) AS totalUsers FROM users"
    );

    const [stores] = await db.query(
      "SELECT COUNT(*) AS totalStores FROM stores"
    );

    const [ratings] = await db.query(
      "SELECT COUNT(*) AS totalRatings FROM ratings"
    );

    return sendResponceSuccess(
      res,
      200,
      "Dashboard fetched successfully",
      {
        totalUsers: users[0].totalUsers,
        totalStores: stores[0].totalStores,
        totalRatings: ratings[0].totalRatings,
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


export const getAllUsers = async (req, res) => {
  try {
    const { name, email, address, role } = req.query;

    let query = `
      SELECT id,name,email,address,role
      FROM users
      WHERE 1=1
    `;

    const values = [];

    if (name) {
      query += " AND name LIKE ?";
      values.push(`%${name}%`);
    }

    if (email) {
      query += " AND email LIKE ?";
      values.push(`%${email}%`);
    }

    if (address) {
      query += " AND address LIKE ?";
      values.push(`%${address}%`);
    }

    if (role) {
      query += " AND role = ?";
      values.push(role);
    }

    const [users] = await db.query(query, values);

    return sendResponceSuccess(
      res,
      200,
      "Users fetched successfully",
      users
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

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const [users] = await db.query(
      `
      SELECT id,name,email,address,role
      FROM users
      WHERE id = ?
      `,
      [id]
    );

    if (users.length === 0) {
      return sendResponceError(
        res,
        404,
        "User not found"
      );
    }

    const user = users[0];

    // If owner then show store rating
    if (user.role === "store_owner") {
      const [ratingData] = await db.query(
        `
        SELECT AVG(r.rating) AS averageRating
        FROM stores s
        LEFT JOIN ratings r
        ON s.id = r.store_id
        WHERE s.owner_id = ?
        `,
        [user.id]
      );

      user.averageRating = Number(
        ratingData[0].averageRating || 0
      ).toFixed(1);
    }

    return sendResponceSuccess(
      res,
      200,
      "User details fetched successfully",
      user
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

export const getAllStores = async (req, res) => {
  try {
    const { name, email, address } = req.query;

    let query = `
      SELECT 
        s.id,
        s.name,
        s.email,
        s.address,
        ROUND(AVG(r.rating),1) AS averageRating
      FROM stores s
      LEFT JOIN ratings r
      ON s.id = r.store_id
      WHERE 1=1
    `;

    const values = [];

    // 🔍 FILTER: NAME
    if (name) {
      query += " AND s.name LIKE ?";
      values.push(`%${name}%`);
    }

    // 🔍 FILTER: EMAIL
    if (email) {
      query += " AND s.email LIKE ?";
      values.push(`%${email}%`);
    }

    // 🔍 FILTER: ADDRESS
    if (address) {
      query += " AND s.address LIKE ?";
      values.push(`%${address}%`);
    }

    // GROUP BY (IMPORTANT for AVG rating)
    query += `
      GROUP BY 
        s.id,
        s.name,
        s.email,
        s.address
    `;

    const [stores] = await db.query(query, values);

    return sendResponceSuccess(
      res,
      200,
      "Stores fetched successfully",
      stores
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


export const getStoreById = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. STORE INFO
    const [storeRows] = await db.query(
      `
      SELECT
        s.id,
        s.name,
        s.email,
        s.address,
        ROUND(AVG(r.rating),1) AS averageRating
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      WHERE s.id = ?
      GROUP BY s.id, s.name, s.email, s.address
      `,
      [id]
    );

    if (storeRows.length === 0) {
      return res.status(404).json({
        message: "Store not found",
      });
    }

    const store = storeRows[0];

    // 2. RATINGS LIST (IMPORTANT PART)
    const [ratings] = await db.query(
      `
      SELECT
        u.name,
        u.email,
        r.rating
      FROM ratings r
      JOIN users u ON u.id = r.user_id
      WHERE r.store_id = ?
      ORDER BY r.id DESC
      `,
      [id]
    );

    return res.json({
      success: true,
      data: {
        ...store,
        ratings,
      },
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "DB Error",
    });
  }
};
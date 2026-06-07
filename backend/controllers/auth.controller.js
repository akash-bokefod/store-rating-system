import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../config/db.js";
import { sendResponceError, sendResponceSuccess } from "../functions/sendResponce.js";

export const signupUser = async (req, res) => {
  try {
    const { name, email, password, address } = req.body;
    try {
      const [result]=await db.query("SELECT * FROM users WHERE email=?",[email]);
      if(result.length>0) return sendResponceSuccess(res,409,"Email all ready exist");

      const hashPass=await bcrypt.hash(password,10);
      const [rows] =await db.query(
        "INSERT INTO users (name,email,password,address) VALUES (?,?,?,?)",
      [name,email,hashPass,address]);
      if(rows.length===0){
        sendResponceError(res,500,"DB error");
      }
      const userId=rows.insertId;
      const token=jwt.sign({user:userId,role:'user'},process.env.JWT_SECRET,{ expiresIn: "7d" });
      res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });
      sendResponceSuccess(res,201,"Signup successful",{userId,name,email,role:"user"});
    } catch (error) {
      console.log(error);
      sendResponceError(res,500,"DB error");
    }
    // db.query(
    //   "SELECT * FROM users WHERE email = ?",
    //   [email],
    //   async (err, result) => {
    //     if (err) {
    //       return sendResponceError(res, 500, "DB Error");
    //     }

    //     if (result.length > 0) {
    //       return sendResponceError(res, 409, "Email already exists");
    //     }

    //     // hash password
    //     const hashPass = await bcrypt.hash(password, 10);

    //     // insert user (default role = user)
    //     db.query(
    //       "INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)",
    //       [name, email, hashPass, address, "user"],
    //       (err, result) => {
    //         if (err) {
    //           return sendResponceError(res, 500, "Insert Error");
    //         }

    //         const userId = result.insertId;

    //         // token
    //         const token = jwt.sign(
    //           { id: userId, role: "user" },
    //           process.env.JWT_SECRET,
    //           { expiresIn: "7d" }
    //         );

    //         // cookie
    //         res.cookie("token", token, {
    //           httpOnly: true,
    //           secure: false,
    //           sameSite: "lax",
    //           maxAge: 7 * 24 * 60 * 60 * 1000,
    //         });

    //         return sendResponceSuccess(res, 201, "Signup successful", {
    //           id: userId,
    //           name,
    //           email,
    //           role: "user",
    //         });
    //       }
    //     );
    //   }
    // );
  } catch (error) {
    console.log(error);
    return sendResponceError(res, 500, "Internal Server Error");
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [rows] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (rows.length === 0) {
      return sendResponceError(res, 401, "Invalid email or password");
    }

    const user = rows[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return sendResponceError(res, 401, "Invalid email or password");
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return sendResponceSuccess(res, 200, "Login successful", {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });

  } catch (error) {
    console.log(error);
    return sendResponceError(res, 500, "Internal Server Error");
  }
};

export const logoutUser = (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });

    return sendResponceSuccess(res, 200, "Logout successful");
  } catch (error) {
    console.log(error);
    return sendResponceError(res, 500, "Internal Server Error");
  }
};

export const getMe = async (req, res) => {
  try {
    const userId = req.user.id;

    const [rows] = await db.query(
      "SELECT id, name, email, address, role FROM users WHERE id = ?",
      [userId]
    );

    if (rows.length === 0) {
      return sendResponceError(res, 404, "User not found");
    }

    return sendResponceSuccess(res, 200, "User fetched successfully", rows[0]);

  } catch (error) {
    console.log(error);
    return sendResponceError(res, 500, "Server error");
  }
};


export const adminCreateUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.query(
      "INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)",
      [name, email, hashedPassword, address, role]
    );

    return sendResponceSuccess(res, 201, "User created by admin", {
      userId: result.insertId
    });

  } catch (error) {
    return sendResponceError(res, 500, "DB Error");
  }
};


export const updatePassword = async (req, res) => {
  try {
    const userId = req.user.id;

    const { oldPassword, newPassword } = req.body;


    const [users] = await db.query(
      "SELECT * FROM users WHERE id = ?",
      [userId]
    );

    if (users.length === 0) {
      return sendResponceError(
        res,
        404,
        "User not found"
      );
    }

    const user = users[0];

    const isMatch = await bcrypt.compare(
      oldPassword,
      user.password
    );

    if (!isMatch) {
      return sendResponceError(
        res,
        400,
        "Old password is incorrect"
      );
    }

    const hashPassword = await bcrypt.hash(
      newPassword,
      10
    );

    await db.query(
      "UPDATE users SET password = ? WHERE id = ?",
      [hashPassword, userId]
    );

    return sendResponceSuccess(
      res,
      200,
      "Password updated successfully"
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
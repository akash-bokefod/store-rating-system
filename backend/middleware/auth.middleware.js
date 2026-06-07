import jwt from "jsonwebtoken";
import { sendResponceError } from "../functions/sendResponce.js";

const authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return sendResponceError(res,401,"Unauthorized");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    return sendResponceError(res,401,"Invalid Token");
  }
};

export default authMiddleware;
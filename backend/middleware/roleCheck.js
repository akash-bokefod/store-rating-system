import { sendResponceError } from "../functions/sendResponce.js";

export const isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return sendResponceError(res,403,"Admin access only");
  }

  next();
};

export const isUser= (req, res, next) => {
  if (req.user.role !== "user") {
    return sendResponceError(res,403,"Only normal users can submit ratings");
  }

  next();
};

export const isOwner= (req, res, next) => {
  if (req.user.role !== "store_owner") {
    return sendResponceError(res,403,"store owner access only");
  }

  next();
};
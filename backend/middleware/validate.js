import { sendResponceError } from "../functions/sendResponce.js";

export const validate = (schema) => {
  return (req, res, next) => {
    if(!req.body){
        return sendResponceError(res,400,"filelds are require");
    }
    const { error } = schema.validate(req.body);

    if (error) {
      return sendResponceError(res,400,error.details[0].message);
    }
    next();
  };
};
import { Types } from "mongoose";
import { asyncHandler } from "../utils/response.js";
import Joi from "joi";
import { genderEnum } from "../DB/models/User.Model.js";

export const generalFields = {
  fullName: Joi.string().min(2).max(20).case("lower").messages({
    "string.min": "min fullName length is 2 char",
    "string.max": "max fullName length is 20 char",
    "any.required": "fullName is mandatory !!",
  }),
  email: Joi.string().email({
    minDomainSegments: 2,
    maxDomainSegments: 3,
    tlds: { allow: ["com", "net"] },
  }),
  password: Joi.string().pattern(
    new RegExp(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/)
  ),
  confirmPassword: Joi.string().valid(Joi.ref("password")).messages({
    "any.only": "Confirm password must match password",
  }),
  phone: Joi.string().pattern(
    new RegExp(/^(?:\+20|0020)(1[0125]\d{8})$|^(01[0125]\d{8})$/)
  ),
  otp: Joi.string().pattern(new RegExp(/^\d{6}$/)),
  idToken: Joi.string().token(),
  idMongoDB: Joi.string().custom((value, helper) => {
    return Types.ObjectId.isValid(value)
      ? true
      : helper.message("In-valid mongoDB ID");
  }),
  gender: Joi.string().valid(...Object.values(genderEnum)),
  file: {
    fieldname: Joi.string().required(),
    originalname: Joi.string().required(),
    encoding: Joi.string().required(),
    mimetype: Joi.string().required(),
    finalPath: Joi.string().required(),
    destination: Joi.string().required(),
    filename: Joi.string().required(),
    path: Joi.string().required(),
    size: Joi.number().positive().required(),
  },
};

export const validation = (schema) => {
  return asyncHandler(async (req, res, next) => {
  
    const validationError = [];
    for (const kye of Object.keys(schema)) {
      const validationResult = schema[kye].validate(req[kye], {
        abortEarly: false,
      }); 
      if (validationResult.error) {
        validationError.push(validationResult.error?.details);
      }
    }
    if (validationError.length) {
      return res.status(400).json({
        error_message: "validation error",
        error: validationError,
      });
    }
    return next();
  });
};

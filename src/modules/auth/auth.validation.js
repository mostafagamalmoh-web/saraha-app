import Joi from "joi";
import { generalFields } from "../../middleware/validation.middleware.js";
import { customAlphabet } from "nanoid";

export const signup = {
  body: Joi.object()
    .keys({
      fullName: generalFields.fullName.required(),
      email: generalFields.email.required(),
      password: generalFields.password.required(),
      confirmPassword: generalFields.confirmPassword.required(),
      phone: generalFields.phone.required(),
    })
    .required(),
};

export const login = {
  body: Joi.object()
    .keys({
      email: generalFields.email.required(),
      password: generalFields.password.required(),
    })
    .required(),
};

export const confirmEmail = {
  body: Joi.object()
    .keys({
      email: generalFields.email.required(),
      otp: generalFields.otp.required(),
    })
    .required(),
};

export const signupWithGmail = {
  body: Joi.object()
    .keys({
      idToken: generalFields.idToken.required(),
    })
    .required(),
};

export const sendForgetPassword = {
  body: Joi.object()
    .keys({
      email: generalFields.email.required(),
    })
    .required(),
};

export const verifyForgetPassword = {
  body: Joi.object()
    .keys({
      email: generalFields.email.required(),
      otp: generalFields.otp.required(),
    })
    .required(),
};

export const resetForgetPassword = {
  body: Joi.object()
    .keys({
      email: generalFields.email.required(),
      otp: generalFields.otp.required(),
      password: generalFields.password.required(),
      confirmPassword: generalFields.confirmPassword.required(),
    })
    .required(),
};



// nanoId 

export const nanoidValidation = async ({
  match = "0123456789",
  num = 6,
} = {}) => {
  return customAlphabet(match, num)();
};
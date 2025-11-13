import Joi from "joi";

export const password = Joi.string().min(8).required().messages({
  "string.min": "Password must be at least 8 characters long",
  "any.required": "Password is required",
});

export const email = Joi.string().email().required().messages({
  "string.email": "Must be a valid email",
  "any.required": "Email is required",
});

export const objectId = Joi.string().required().messages({
  "any.required": "ID is required",
});

export default {
  password,
  email,
  objectId,
};

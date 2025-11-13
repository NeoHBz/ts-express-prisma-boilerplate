import Joi from "joi";

const envVarsSchema = Joi.object()
  .keys({
    NODE_ENV: Joi.string()
      .valid("production", "development", "test")
      .default("development")
      .description("Application environment"),
    PORT: Joi.number()
      .default(3000)
      .description("Port number for the server"),
    DATABASE_URL: Joi.string()
      .required()
      .description("PostgreSQL database connection URL")
      .messages({
        "any.required":
          "DATABASE_URL is required. Please set it in your .env file or environment variables.",
        "string.empty":
          "DATABASE_URL cannot be empty. Please provide a valid PostgreSQL connection string.",
      }),
    LOG_LEVEL: Joi.string()
      .valid("debug", "info", "error")
      .default("info")
      .description("Logging level"),
  })
  .unknown();

export default envVarsSchema;

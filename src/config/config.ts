import dotenv from "dotenv";
import path from "path";
import envVarsSchema from "./env.validation";

// Load .env file - works with both CommonJS and ESM
const envPath = path.resolve(process.cwd(), ".env");
const result = dotenv.config({ path: envPath });

// Check if .env file was loaded
if (result.error) {
  console.warn(`Warning: Could not load .env file from ${envPath}`);
  console.warn("Make sure to set environment variables or create a .env file");
}

// Validate environment variables
const { value: envVars, error } = envVarsSchema
  .prefs({ errors: { label: "key" } })
  .validate(process.env, { allowUnknown: true });

if (error) {
  const missingVars = error.details.map((detail) => detail.message).join("\n  - ");
  throw new Error(
    `Environment validation failed:\n  - ${missingVars}\n\nPlease check your .env file or environment variables.`
  );
}

export default {
  env: envVars.NODE_ENV,
  port: envVars.PORT,
  database: {
    url: envVars.DATABASE_URL,
  },
  logging: {
    level: envVars.LOG_LEVEL,
  },
};

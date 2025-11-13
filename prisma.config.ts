import path from "path";
import { defineConfig } from "prisma/config";
import dotenv from "dotenv";
import fs from "fs";

function getEnvFile() {
    if (process.env.NODE_ENV === "production") {
        const prodPath = path.resolve(process.cwd(), ".env.production");
        if (fs.existsSync(prodPath)) return ".env.production";
    }

    if (process.env.NODE_ENV === "development") {
        const devPath = path.resolve(process.cwd(), ".env.development");
        if (fs.existsSync(devPath)) return ".env.development";
    }

    const defaultPath = path.resolve(process.cwd(), ".env");
    if (fs.existsSync(defaultPath)) return ".env";

    console.warn("⚠️ No .env file found. Proceeding without environment variables.");
    return "";
}

const envFile = getEnvFile();

dotenv.config({ path: path.resolve(process.cwd(), envFile) });

export default defineConfig({
    schema: path.join("prisma", "schema.prisma"),
    migrations: {
        path: path.join("prisma", "migrations"),
        seed: "ts-node ./prisma/seed.ts",
    },
});

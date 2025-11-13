import { PrismaClient } from "@prisma/client";
import config from "./config/config";

interface CustomNodeJsGlobal {
  prisma?: PrismaClient;
}

const globalForPrisma = globalThis as unknown as CustomNodeJsGlobal;

const prisma = globalForPrisma.prisma || new PrismaClient();

if (config.env === "development") globalForPrisma.prisma = prisma;

export default prisma;

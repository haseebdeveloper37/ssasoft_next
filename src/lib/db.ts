import "server-only";
import { PrismaClient } from "@prisma/client";

// One PrismaClient per server process. In development, Next.js hot reload would otherwise
// create a new client (and connection pool) on every file change.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const db = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;

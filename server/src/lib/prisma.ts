import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";

// const connectionString = `${process.env.DATABASE_URL}`;
const connectionString =
  process.env.NODE_ENV === "test"
    ? process.env.TEST_DATABASE_URL
    : process.env.DATABASE_URL;

if (!connectionString) throw new Error("connectionsString missing");
console.log({ connectionString });
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({
  adapter,
  omit: {
    character: {
      xCor: true,
      yCor: true,
    },
  },
});

export { prisma };

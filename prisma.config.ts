import { configDotenv } from "dotenv"
import path from "node:path"
import type { PrismaConfig } from "prisma"

configDotenv({
  debug: process.env.DEBUG?.toString() === "true" || false,
})

export default {
  schema: path.join("src/prisma/schemas", "btc.schema.prisma"),
} satisfies PrismaConfig

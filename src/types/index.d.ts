import { mst_user } from "@/prisma/generated/btc"
import * as express from "express"

declare global {
  namespace Express {
    export interface Request {
      user?: Exclude<mst_user, "password">
      query_cleaned: unknown
      sanitizeBody: (clear_at: "body" | "headers" | "query" | "params", stripped_data?: any[]) => void
    }
  }
}

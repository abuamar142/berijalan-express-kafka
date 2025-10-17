import { Request } from "express"

export const sanitizeBody: Request["sanitizeBody"] = function (
  this: Request,
  clear_at: "body" | "headers" | "query" | "params",
  stripped_data: any[] = ["", undefined, null],
): void {
  Object.entries(this[clear_at]).forEach(([key, value]) => {
    if (typeof value)
      if (stripped_data.includes(value as any)) {
        delete this[clear_at][key]
      }
  })
}

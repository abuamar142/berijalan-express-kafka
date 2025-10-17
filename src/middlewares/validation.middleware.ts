import { NextFunction, Request, Response } from "express"
import { ZodError, ZodTypeAny } from "zod/v3"
import { handleError } from "../utils/error.util"

const validateBody =
  <T extends ZodTypeAny>(schema: T) =>
  async (req: Request, _res: Response, next: NextFunction) => {
    try {
      const body = await schema.parseAsync(req.body)
      req.body = body
      next()
    } catch (error: unknown) {
      if (error instanceof ZodError) {
        next(error)
      } else {
        handleError({ message: "An unexpected validation error occurred during body validation.", status_code: 500 })
      }
    }
  }

const validateQuery =
  <T extends ZodTypeAny>(schema: T) =>
  async (req: Request, _res: Response, next: NextFunction) => {
    try {
      const query = await schema.parseAsync(req.query)
      req.query_cleaned = query
      next()
    } catch (error: unknown) {
      if (error instanceof ZodError) {
        next(error)
      } else {
        handleError({ message: "An unexpected validation error occurred during query validation.", status_code: 500 })
      }
    }
  }

const validateParams =
  <T extends ZodTypeAny>(schema: T) =>
  async (req: Request, _res: Response, next: NextFunction) => {
    try {
      const params = await schema.parseAsync(req.params)
      req.params = params
      next()
    } catch (error: unknown) {
      if (error instanceof ZodError) {
        next(error)
      } else {
        handleError({ message: "An unexpected validation error occurred during params validation.", status_code: 500 })
      }
    }
  }

const validateFormData =
  <T extends ZodTypeAny>(schema: T) =>
  async (req: Request, _res: Response, next: NextFunction) => {
    try {
      let parsedData: Record<string, unknown> = {}

      if (req.body && typeof req.body.data === "string") {
        try {
          parsedData = { data: JSON.parse(req.body.data) }
        } catch {
          handleError({
            message: "Invalid JSON format in 'data' field.",
            status_code: 400,
          })
        }
      } else if (req.body && req.body.data !== undefined) {
        handleError({ message: "The 'data' field must be a JSON string.", status_code: 400 })
      }

      const combinedData = parsedData

      await schema.parseAsync(combinedData)
      req.body = parsedData
      next()
    } catch (error: unknown) {
      if (error instanceof ZodError) {
        next(error)
      } else {
        handleError({
          message: "An unexpected validation error occurred during form data validation.",
          status_code: 500,
        })
      }
    }
  }

export const validate = {
  body: validateBody,
  query: validateQuery,
  params: validateParams,
  formData: validateFormData,
}

import { IGlobalResponse, IHandleErrorProps, IServiceError, TGlobalErrorMsg } from "@/interfaces/global.interface"
import { PrismaClientKnownRequestError } from "@/prisma/generated/btc/runtime/library"
import { HttpStatusCode } from "axios"
import { ZodError } from "zod/v3"
import { Request, Response, NextFunction } from "express"

export const handleError = (params: IHandleErrorProps): IServiceError => {
  const { message, status_code, errors } = params
  if (errors && typeof errors !== "string" && "status_code" in errors) throw errors

  console.log("Error:", JSON.stringify(params, null, 2))

  const error: IServiceError = new Error(message)
  error.status_code = status_code || 500
  if (errors) {
    error.errors = errors
  }
  throw error
}

export const handleDefaultError = (e: any) => {
  throw handleError({
    message: "Uncaught error!",
    status_code: HttpStatusCode.InternalServerError,
    errors: e,
  })
}

export const globalErrorContinuer = (_req: Request, _res: Response, next: NextFunction) => {
  next(createError(404))
}

export const globalErrorHandler = (err: Error | IServiceError, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack)

  let statusCode: number = (err as IServiceError).status_code || 500
  let message: string = err.message || "An unexpected error occurred."
  let errors: TGlobalErrorMsg

  if (err instanceof ZodError) {
    statusCode = 400
    message = "Validation failed."
    errors = err.errors.map((e) => `${e.path.join(".")}: ${e.message}`)
  } else if (err instanceof PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      statusCode = 409
      const target = (err.meta?.target as string[] | undefined)?.join(", ") || "field(s)"
      message = `A record with the provided ${target} already exists.`
    } else {
      statusCode = 500
      message = "Database operation failed."
    }
  } else if ((err as IServiceError).status_code) {
    statusCode = (err as IServiceError).status_code || 500
    message = err.message
    errors =
      (err as IServiceError).errors ||
      "Unexpected error occured, please see the server log for more detailed information!"
  }

  res.status(statusCode).json({ status: false, message, error: errors || err.message } as IGlobalResponse)
}

function createError(arg0: number): any {
  throw new Error("Hayoloo, mau kemana, awkwkwkw.")
}

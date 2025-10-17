import createHttpError from "http-errors"
import { findPrismaErrorInfo } from "prisma-common-error-handle"

export const handlePrismaError = (err: any) => {
  console.error("Error Prisma:", err)
  const { message, status } = findPrismaErrorInfo(err)

  if (status === 500) {
    return createHttpError(500, "Internal Server Error")
  }
  return createHttpError(status, message)
}

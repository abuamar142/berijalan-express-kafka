import { NextFunction, Request, Response } from "express"

export const authenticate = () => async (req: Request, _res: Response, next: NextFunction) => {
  try {
    next()
  } catch (error) {
    next(error)
  }
}

export const validateHeadre = (req: Request, _res: Response, next: NextFunction) => {
  try {
    const baseHeader = {}

    next()
  } catch (error) {
    next(error)
  }
}

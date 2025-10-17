import { SLoginUser, SRegisterUser } from "@services/auth.service"
import { NextFunction, Request, Response } from "express"

export const CLoginUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const resData = await SLoginUser()

    res.json(resData)
  } catch (e) {
    next(e)
  }
}

export const CRegisterUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const resData = await SRegisterUser()
    res.json(resData)
  } catch (e) {
    next(e)
  }
}

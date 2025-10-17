import { CLoginUser, CRegisterUser } from "@controllers/user.controller"
import { Router } from "express"

const router = Router()

router.post("/login", CLoginUser)
router.post("/register", CRegisterUser)

export default router

import { validateHeadre } from "@middlewares/auth.middleware"
import { Router } from "express"

const router = Router()

router.use(validateHeadre)

export default router

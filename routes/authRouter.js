import express from "express"
import { getMe, login, signUp } from "../controllers/authController.js"
import { authMiddleware } from "../middleware/authMiddleware.js"
const router = express.Router()

router.post('/signup',signUp)
router.post("/login",login)
router.get("/me",authMiddleware,getMe)
export default router
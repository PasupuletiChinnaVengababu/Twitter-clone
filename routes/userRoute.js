import express from "express"
import { authMiddleware } from "../middleware/authMiddleware.js"
import { followerUnfollower, getSuggestedUSer, getuserProfile, updateProfile } from "../controllers/userController.js"
 const router=express.Router()


 router.get("/profile/:username",authMiddleware,getuserProfile)
 router.post("/profile/:id",authMiddleware,followerUnfollower)
 router.get("/suggestedUsers",authMiddleware,getSuggestedUSer)
 router.post("/update",authMiddleware,updateProfile)
 
 export default router
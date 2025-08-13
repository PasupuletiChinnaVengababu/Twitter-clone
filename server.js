import express from "express";
import cors from "cors"
import { connectDb } from "./lib/db.js";
import authRouter from "./routes/authRouter.js"
import userRoute from "./routes/userRoute.js"
import { v2 as cloudinary } from "cloudinary";
const app=express();
cloudinary.config({
	cloud_name:"dlo2h0nxp",
	api_key: "157843767934159",
	api_secret: "tcphPfGyLYeY3dF5mCSWZlezNgE"
});

app.use(express.json())
app.use(cors())
app.use("/api/auth",authRouter)
app.use("/api/user",userRoute)
connectDb()
app.listen(8000,()=>{
    console.log("server is running http://localhost:8000")
})
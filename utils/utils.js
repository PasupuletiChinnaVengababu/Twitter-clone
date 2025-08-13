import jwt from "jsonwebtoken"
import 'dotenv/config.js'

export const generateToken=(id)=>{
    const token=jwt.sign({id:id},process.env.SECRET)
    return token;
}
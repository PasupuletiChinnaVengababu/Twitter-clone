import mongoose from "mongoose";
import 'dotenv/config.js'

export const connectDb=async()=>{
    try{
       const conn=await mongoose.connect(process.env.Mongo_url)
       console.log("coonection :",conn.connection.host)
    }
    catch(error){
        console.log(error.message)
    }
}
import mongoose from "mongoose";
import { configDotenv } from "dotenv";

configDotenv();

const connectDB = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("connected to db")
    } catch (e) {
           console.error(e, "error");
    }
}

export default connectDB;
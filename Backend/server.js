import dotenv from "dotenv"
import app from "./app.js";
import connectDB from "./src/config/database.js";
dotenv.config()

connectDB()
app.listen(5000, ()=>{
    console.log("server is listening on ")
})
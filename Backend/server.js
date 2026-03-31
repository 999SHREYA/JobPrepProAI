import dotenv from "dotenv"
import app from "./src/app.js";
import connectDB from "./src/config/database.js";
// import { main } from "./src/services/ai.service.js";
dotenv.config()

connectDB()
// main()
app.listen(5000, ()=>{
    console.log("server is listening on ")
})
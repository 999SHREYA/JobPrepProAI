import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type:String,
        require:true,
        unique:[true, "username already taken"]
    },
    email: {
        type:String,
        require:true,
        unique:[true, "account already exist with this email address"]
    },
    password:{
        type:String,
        require:true
    }
},{timestamps:true})

export  const UserModel = mongoose.model("User", userSchema)
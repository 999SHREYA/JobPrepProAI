import { UserModel } from "../models/user.models.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv"
dotenv.config();
import bcrypt from "bcryptjs";
import tokenBlacklistModel from "../models/blacklist.model.js";
// JSDoc Comment
/**@name registerUserController
*@description register a new user , expects *username, email and password in the request
*@access Public
*/


export async function registerUserController(req, res) {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ message: "please provide username, email, password" })
    }

    const isUserAlreadyExist = await UserModel.findOne({
        $or:[{username},{email}]
    })
    if(isUserAlreadyExist){
        return res.status(400).json({message:"suer already exist"})
    }

 const hash = await bcrypt.hash(password,10)
 const user = await UserModel.create({
    username,
    email,
    password: hash
 })

 const token = jwt.sign({
    id:user._id ,username: user.username
 }, 
 process.env.JWT_SECRETE,
 {expiresIn :"7d"}
)

res.cookie("token", token)

res.status(201).json({
    message: "User register successfully",
    user:{
        id: user._id,
        username: user.username,
        email:user.email
    }
})
}

/**@name registerUserController
*@description login a user , expects  email and password in the request
*@access Public
*/
export async function loginUserController(req,res) {
    const {email, password} = req.body

    const user = await UserModel.findOne({email})

    if(!user){
        return res.status(400).json({message:"user doesn't exist with this email address"})
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if(!isPasswordValid){
        return res.status(400).json({message:"email or password incorrect"})
    }

    const token = jwt.sign({id:user._id, username:user.username},
        process.env.JWT_SECRETE,
        {expiresIn:"7d"}
    )

    res.cookie("token",token)
    res.status(200).json({
        message:"User logged in succesfully.",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })
}
/**@name logoutUserController
*@description logout a user , 
*@access Public
*/
export async function logoutUserController(req, res){

    const token  = req.cookies.token

    if(token){
        await tokenBlacklistModel.create({token})
    }

    res.clearCookie("token")

    res.status(200).json({message:"user succesfully logout"})
}

/**@name getMeController
*@description fetch user details , 
*@access private
*/
export async function getMeController(req,res){
    const user = await UserModel.findById(req.user.id)

    res.status(200).json({
        message:"user details fetch succesfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })
}
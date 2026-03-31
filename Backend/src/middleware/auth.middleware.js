import jwt from "jsonwebtoken"
import tokenBlacklistModel from "../models/blacklist.model.js";


export async function authUser(req,res,next){
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({message:"Token not provided"})
    }

    const isBlacklisted = await tokenBlacklistModel.findOne({
        token
    })

    if(isBlacklisted){
        return res.status(401).json({message:"Invalid Token"})
    }
    try {
       const decoded = jwt.verify(token, process.env.JWT_SECRETE) 
       req.user = decoded
           next()
    } catch (error) {
        return res.status(401).json({
            message:"Invalid token"
        })
    }



}



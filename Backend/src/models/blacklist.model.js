import mongoose from "mongoose";

const blacklisttokenSchema = new mongoose.Schema({
    token:{
        type:String,
        require:['true', 'token is requried to be added in blacklist']
    }
}, {timestamps:true})

 const tokenBlacklistModel = mongoose.model("blacklistTokens" , blacklisttokenSchema)

export default tokenBlacklistModel;
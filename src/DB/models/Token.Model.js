import { Schema } from "mongoose";
import mongoose from "mongoose";



const TokenSchema = new Schema({
    jti:{
        type:String,
        required:true,
        unique:true
    },
    expiresin:{
        type:Date,
        required:true
    },
    userId:{
        type:Schema.Types.ObjectId,
        ref:"users",
        required:true
    }
    
},{timestamps : true})



 const TokenModel = mongoose.model("tokens" , TokenSchema)

 export default TokenModel

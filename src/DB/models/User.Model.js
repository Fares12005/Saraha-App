import { Schema } from "mongoose";
import mongoose from "mongoose";

export const provider = {
    system : "SYSTEM",
    google : "GOOGLE",
}

export const role = {
    user : "User",
    admin : "Admin",
}




const UserSchema = new Schema({
    firstname:{
        type:String,
        required:true,
        trim:true,
        minLength:[3 , "first name must be at least 3 characters"],
        maxLength:[20 , "first name must be at most 20 characters"]
    },
    lastname:{
        type:String,
        required:true,
        trim:true,
        minLength:[3 , "last name must be at least 3 characters"],
        maxLength:[20 , "last name must be at most 20 characters"]
    },
    email:{
        type:String,
        required:true,
        trim:true,
        lowercase:true,
        unique:true,
    },
    password:{
        type:String,
        required:function(){
            return this.provider === provider.system ? true : false
        },
        minLength:[6 , "password must be at least 6 characters"],
    },
    gender:{
        type:String,
        enum:["male" , "female"],
        default:"male",
        required:true
    },
    phone:String,
    confirmEmail:Date,
   // profailImage:String,
    //covserImage:[String],

    profailCloudImage:{public_Id:String , Secure_url:String},
    covserCloudImage:[{public_Id:String , Secure_url:String}],
    confirmEmailOTP:String,
    deletedAT:Date,
    deletedBy:{type: mongoose.Schema.Types.ObjectId , ref:"users"},
    restoredAT:Date,
    restoredBy:{type: mongoose.Schema.Types.ObjectId , ref:"users"},
    forgetPasswordOTP:String,
    changeCredentialsTime:Date,
    provider:{
        type:String,
        enum:{
            values:Object.values(provider),
            message:"provider must be system or google"
        },
        default:provider.system
    },
    role:{
        type:String,
        enum:{
            values:Object.values(role),
            message:"role must be user or admin"
        },
        default:role.user
    }
},{timestamps : true , toJSON:{virtuals:true} , toObject:{virtuals:true}})


UserSchema.virtual("messages" , {
    localField:"_id",
    foreignField:"reciverId",
    ref:"messages"
})


 const UserModel = mongoose.model("users" , UserSchema)

 export default UserModel

import UserModel, { provider } from "../../DB/models/User.Model.js"
import  {decrypt}  from "../../Utils/encrypto.utils.js"
import { role } from "../../DB/models/User.Model.js"
import bcrypt from "bcrypt"
import { emailEvent } from "../../Utils/events.Utils.js"
import { nanoid } from "nanoid"
import { logoutEnum } from "../../Utils/Token.Utils.js"
import {cloudly} from "../../Utils/Multer/cloudly.Utils.js"


export const getSingleUser = async (req , res , next) => {
     
    
    
    const user = await UserModel.findById({_id:req.user._id , populate:[{path:"messages  "}]})

    
    req.user.phone = decrypt(req.user.phone)
    return  res.status(200).json({data: user , meesages:"user found successfully"})
}


export const shareProfile = async (req , res , next) =>{

    const {userId} = req.params
    const user = await UserModel.findOne({_id:userId , confirmEmail:{$exists:true}})
    if(!user)
    return next(new Error("user not found" , {cause:404}))

    return res.status(200).json({data:user , meesages:"user found successfully"})
}


export const updateProfile = async (req , res , next) =>{

    const {userId} = req.params
    const {firstname , lastname} = req.body

    const user = await UserModel.findOne({_id:userId , confirmEmail:{$exists:true}})
    if(!user)
    return next(new Error("user not found" , {cause:404}))

    const updatedUser = await UserModel.updateOne({_id:userId} , {firstname , lastname})

    return res.status(200).json({data:user , meesages:"user updated successfully"})
}


export const freezeUser = async (req , res , next) =>{
   
    const {userId} = req.params

    if(userId && req.user.role !== role.admin) 
    return next(new Error("unauthorized" , {cause:403}))

     const updatedUser = await UserModel.findOneAndUpdate({_id:userId || req.user._id , deletedAT:{$exists:false}}
         ,  {$set:{deletedAT:Date.now() , deletedBy:req.user._id} , $unset:{restoredAT:true , restoredBy:true}})

     return updatedUser ? res.status(200).json({data:updatedUser , meesages:"user freezed successfully"}) : next(new Error("user not found" , {cause:404}))
}


export const restoreUser = async (req , res , next) =>{

    const {userId} = req.params

    const updatedUser = await UserModel.findOneAndUpdate({_id:userId , deletedAT:{$exists:true}}
        ,  {$set:{restoredAT:Date.now() , restoredBy:req.user._id} , $unset:{deletedAT:true , deletedBy:true}}
    )

    return updatedUser ? res.status(200).json({data:updatedUser , meesages:"user restored successfully"}) : next(new Error("user not found" , {cause:404}))
}


export const freezeAccountUser = async (req , res , next) =>{

    if(req.user.role !== role.user)
    return next(new Error("that action is not allowed" , {cause:403}))

    const user = await UserModel.findByIdAndUpdate({_id:req.user._id , deletedAT:{$exists:false}}
        , {$set:{deletedAT:Date.now() , deletedBy:req.user._id}}
    )

    return user ? res.status(200).json({data:user , meesages:"user freezed successfully"}) : next(new Error("user not found" , {cause:404}))
}


export const resortedAccountUser = async (req , res , next) =>{

    if(req.user.role !== role.user)
    return next(new Error("that action is not allowed" , {cause:403}))

    const user = await UserModel.findByIdAndUpdate({_id:req.user._id , deletedAT:{$exists:true}}
        , {$set:{restoredAT:Date.now() , restoredBy:req.user._id} , $unset:{deletedAT:true , deletedBy:true}}
    )

    return user ? res.status(200).json({data:user , meesages:"user freezed successfully"}) : next(new Error("user not found" , {cause:404}))
}


export const hardDeleteUser = async (req , res , next) =>{

const {userId} = req.params

if(req.user.role == role.user)
return next(new Error("that action is not allowed" , {cause:403}))

const user = await UserModel.findOneAndDelete({_id:userId , deletedAT:{$exists:true}  , deletedBy: {$exists:true}}
    , {$unset:{delet:userId}}
)
return user ? res.status(200).json({data:user , meesages:"user deleted successfully"}) : next(new Error("user not found" , {cause:404}))
}


export const updatePassword = async (req , res , next) =>{

    const {oldPassword , password , flag} = req.body

    const isMatch = await bcrypt.compare(oldPassword , req.user.password)
    if(!isMatch)
    return next(new Error("old password not match" , {cause:401}))
    

    let updatdata = {}
    switch (flag) {
        case logoutEnum.logoutfromalldevices:
            updatdata.changecratedtime = new Date()
            break;
        case logoutEnum.logout:
            await TokenModel.create({jti:req.decoded.jti , userId:req.user._id , expiresin:Date.now() - req.decoded.exp})
            break;
   
    }

    const user = await UserModel.findOneAndUpdate({_id:req.user._id} , {password:await bcrypt.hash(password , 10) , updatdata} , {new:true})
    return user ? res.status(200).json({ meesages:"password updated successfully"}) : next(new Error("user not found" , {cause:404}))
}


export const forgetPassword = async (req , res , next) =>{

    const {email} = req.body

    const otp = nanoid(6)
    const hashOtp = await bcrypt.hash(otp , 10) 

    const user = await UserModel.findOneAndUpdate({email , provider:provider.system  , confirmEmail:{$exists:true} , deletedAT:{$exists:false}} 
        ,{forgetPasswordOTP:hashOtp}
    )
    if(!user)
    return next(new Error("user not found" , {cause:404}))


    emailEvent.emit("forgotpassword" , {to:email , firstname:user.firstname})
    return res.status(200).json({meesages:"otp sent successfully"})
}


export const resetPassword = async (req , res , next) =>{

    const {email , otp , password} = req.body

    const user = await UserModel.findOne({email , provider:provider.system  , confirmEmail:{$exists:true} , deletedAT:{$exists:false} , forgetPasswordOTP:{$exists:true}})
    if(!user)
    return next(new Error("user not found" , {cause:404}))

    const isMatch = await bcrypt.compare(otp , user.forgetPasswordOTP)
    if(!isMatch)
    return next(new Error("invalid otp" , {cause:401}))

    const hashPassword = await bcrypt.hash(password , 10)
    const updatedUser = await UserModel.findOneAndUpdate({email , provider:provider.system  , confirmEmail:{$exists:true} , deletedAT:{$exists:false} , forgetPasswordOTP:{$exists:true}} 
        ,{password:hashPassword , $unset:{forgetPasswordOTP:1}}
    )
    return updatedUser ? res.status(200).json({meesages:"password updated successfully"}) : next(new Error("user not found" , {cause:404}))
}


export const updateProfileImage = async (req , res , next) =>{

       const {public_Id , Secure_url} = await   cloudly().uploader.upload(req.file.path , {folder: `sarahaAPP/users/${req.user._id}`})


    const user = await UserModel.findOneAndUpdate({_id:req.user._id} , {profailCloudImage:{public_Id , Secure_url}} )
   

    if(req.user.profailCloudImage?.public_Id)

     await cloudly().uploader.destroy(req.user.profailCloudImage.public_Id)




   return res.status(200).json({data:{user} , meesages:"profile image updated successfully"})

}


export const updateCoverImage = async (req , res , next) =>{


  

    const attachment = [];
    for(const file of req.files){
     const {public_Id , Secure_url} = await   cloudly().uploader.upload(file.path , {folder: `sarahaAPP/users/${req.user._id}`});
     attachment.push({public_Id , Secure_url})
    }

    const user = await UserModel.findOneAndUpdate({_id:req.user._id} , {covserCloudImage: attachment})

    return res.status(200).json({data:{user} , meesages:"cover image updated successfully"})



 }
     


import UserModel from "../../DB/models/User.Model.js"
import meesageModel from "../../DB/models/Messages.Model.js"
import {cloudly} from "../../Utils/Multer/cloudly.Utils.js"


export const sendMessage = async (req , res , next) =>{

    const {reciverId} = req.params
    const {content} = req.body

    const user = await UserModel.findOne({_id:reciverId , deletedAT:{$exists:false}});
    if(!user)
    return next(new Error("user not found" , {cause:404}))

    const attachments = [];
    if(req.files){

        for(const file of req.files){
            const {public_id , secure_url} = await   cloudly().uploader.upload(file.path , {folder: `sarahaAPP/users/${reciverId}`});
            attachments.push({public_id , secure_url})
        }
        
    }

    const message = await meesageModel.create({content , reciverId , attachments , senderId:req.user?._id})

    return res.status(200).json({data:{message} , meesages:"message sent successfully"})

}
import { Schema } from "mongoose";
import mongoose from "mongoose";





const meesageSchema = new Schema({
   
    content:{
        type:String,
        minlength: 2,
        maxlength: 20000,
        required: function(){
            return this.attachments?.length? false : true;
        }
    },
    attachments:[{
        secure_url:String,
        public_id:String

    }],
    reciverId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"users",
        required:true
    },
    senderId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"users",
    }
    

},{timestamps : true})



 const meesageModel = mongoose.model("messages" , meesageSchema)

 export default meesageModel

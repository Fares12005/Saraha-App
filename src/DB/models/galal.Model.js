import { string } from "joi";
import { Schema } from "mongoose";
import mongoose from "mongoose";






const GalalSchema = new Schema({


    BranchId:{
        
        type:string,
        required:true
    },
    TableId:{
        
        type:string,
        required:true
    },
    scannaAt:{
        type:Date,
        required:true
    },
   
   




   
},{timestamps : true})





 const GalalModel = mongoose.model("galal" , GalalSchema)

 export default GalalModel
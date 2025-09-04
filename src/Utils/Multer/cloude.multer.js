import multer from "multer";
import { nanoid } from "nanoid";
import path from "path";
import fs from "fs"




export const cloudeUplode = ({ validation = [],}) =>{
    const storge = multer.diskStorage({});


    const fileFellter = (req , file , cb) =>{
        if(validation.includes(file.mimetype) ){
            cb(null , true)
        }else{
            return cb(new Error("invalid file type") , false)
        }
    }


    return multer({ fileFellter ,storage : storge})
}
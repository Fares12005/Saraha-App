import { log } from "console";
import multer from "multer";
import { nanoid } from "nanoid";
import path from "path";
import fs from "fs"

export const fileValidation = {
    images : ["image/png" , "image/jpg" , "image/jpeg"],
    videos : ["video/mp4" , "video/ogg" , "video/webm"],
    audios : ["audio/mpeg" , "audio/ogg" , "audio/webm"],
    documents : [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "application/vnd.oasis.opendocument.presentation",
        "application/vnd.oasis.opendocument.spreadsheet",
        "application/vnd.oasis.opendocument.text"
    ]
}


export const uplode = ({customPath = "general" , validation = [],}) =>{
let basepath = `./uplodes/${customPath}`
const fullpath = path.resolve(`./src/${basepath}`)



    if(!fs.existsSync(fullpath)) fs.mkdirSync(fullpath)



    const storge = multer.diskStorage({
        destination:(req , file , cb) =>{

            if(req.user?._id) basepath  +=  `/${req.user._id}`
            const fullpath = path.resolve(`./src/${basepath}`)
            if(!fs.existsSync(fullpath)) fs.mkdirSync(fullpath , {recursive:true})
            cb(null , path.resolve(fullpath))
        },
        filename:(req , file , cb) =>{

            const uniquefilename =  nanoid() +file.originalname
            file.finalPath = `${basepath}/${uniquefilename}`
            
            cb(null ,  uniquefilename)
        }
    })

    const fileFellter = (req , file , cb) =>{
        if(validation.includes(file.mimetype) ){
            cb(null , true)
        }else{
            return cb(new Error("invalid file type") , false)
        }
    }


    return multer({ fileFellter ,storage : storge})
}
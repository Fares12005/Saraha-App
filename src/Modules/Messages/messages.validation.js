import Joi from "joi";
import { generalFields } from "../../Middlewares/Validation.middlewares.js"
import { fileValidation } from "../../Utils/Multer/multer.Utlis.js";


export const messageValidation = {
    params:Joi.object({
        reciverId: generalFields.id.required()
    }).required(),
    body:Joi.object({
        content: Joi.string().min(2).max(20000),
    }),
    files:Joi.array().items(Joi.object({
        fieldname: generalFields.file.fieldname.valid("profileImage").required(),
        originalname: generalFields.file.originalname.required(),
        encoding: generalFields.file.encoding.required(),
        mimetype: generalFields.file.mimetype.valid(...fileValidation.images).required(),
        size: generalFields.file.size.max(5*1024*1024).required(),
        path: generalFields.file.path.required(),
        filename: generalFields.file.filename.required(),
        destination:generalFields.file.destination.required(),

    })).min(0).max(5)
}
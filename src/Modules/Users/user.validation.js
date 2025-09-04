import joi from "joi"
import { generalFields } from "../../Middlewares/Validation.middlewares.js"
import { logoutEnum } from "../../Utils/Token.Utils.js"
import { fileValidation } from "../../Utils/Multer/multer.Utlis.js"




export const shareprofailValidation = {
    params:joi.object({
        userId: generalFields.id.required()
    }).required()
}
export const updateprofailValidation = {
    params:joi.object({
        userId: generalFields.id.required()
    }).required()
}

export const freezeUserValidation = {
    params:joi.object({
        userId: generalFields.id
    })
}

export const restoreUserValidation = {
    params:joi.object({
        userId: generalFields.id.required()
    })
}

export const updatePasswordValidation = {
    body:joi.object({
        oldPassword: generalFields.password.required(),
       password : generalFields.password.not(joi.ref("oldPassword")).required(),
        confirmPassword: generalFields.confirmPassword

    })
}

export const forgotPasswordValidation = {
    body:joi.object({
        email: generalFields.email.required()

    })
}


export const resetPasswordValidation = {
    body:joi.object({
        flag:joi.string().valid(...Object.values(logoutEnum)).default(logoutEnum.stayloggedin),
        email: generalFields.email.required(),
        otp: generalFields.otp.required(),
        password: generalFields.password.required(),
        confirmPassword: generalFields.confirmPassword

    })
}


export const updateImageValidation = {
    file:joi.object({
        fieldname: generalFields.file.fieldname.valid("profileImage").required(),
        originalname: generalFields.file.originalname.required(),
        encoding: generalFields.file.encoding.required(),
        mimetype: generalFields.file.mimetype.valid(...fileValidation.images).required(),
        size: generalFields.file.size.max(5*1024*1024).required(),
        path: generalFields.file.path.required(),
        filename: generalFields.file.filename.required(),
        finalpath:generalFields.file.finalpath.required(),
        destination:generalFields.file.destination.required()
    })
}


export const CoverImageValidation = {
    file: joi.array().items(joi.object({
        fieldname: generalFields.file.fieldname.valid("profileImage").required(),
        originalname: generalFields.file.originalname.required(),
        encoding: generalFields.file.encoding.required(),
        mimetype: generalFields.file.mimetype.valid(...fileValidation.images).required(),
        size: generalFields.file.size.max(5*1024*1024).required(),
        path: generalFields.file.path.required(),
        filename: generalFields.file.filename.required(),
        finalpath:generalFields.file.finalpath.required(),
        destination:generalFields.file.destination.required()
    })).required()
}
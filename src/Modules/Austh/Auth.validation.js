import joi from "joi"
import {generalFields} from "../../Middlewares/Validation.middlewares.js"
import { logoutEnum } from "../../Utils/Token.Utils.js"




// joi validation
export const SignUPvalidation = {body:  joi.object({
    firstname: generalFields.firstname.required(),
    lastname: generalFields.lastname.required(),
    email: generalFields.email.required(),
    password: generalFields.password.required(),
    confirmPassword: generalFields.confirmPassword,
    gender: generalFields.gender,
    phone: generalFields.phone,
    role:generalFields.role
}).required(),
}


export const loginvalidation = {body:  joi.object({
    email: generalFields.email.required(),
    password: generalFields.password.required(),
}).required(),}


export const idToken = joi.object({

    idToken:joi.string().required(),
    
}).required()


export const confirmEmailValidation = joi.object({
   
    email: generalFields.email.required(),
    otp:joi.string().required(),
       
}).required()

export const logoutValidation = {
    body:joi.object({

  flage:joi.string().valid(...Object.values(logoutEnum)).default(logoutEnum.stayloggedin)
}).required()
}
import joi from "joi"
import { Types } from "mongoose"

export const generalFields = {
    firstname:joi.string().min(3).max(20),
        lastname:joi.string().min(3).max(20),
        email:joi.string().email({minDomainSegments:2  , tlds:{allow:["com" , "net"]}}),
        password:joi.string().min(6).max(20),
        confirmPassword: joi.ref("password"),
        gender: joi.string().valid("male" , "female"),
        role:joi.string().valid("User" , "Admin"),
        phone: joi.string(),
        id:joi.string().custom((value , helper )=>{
            return Types.ObjectId.isValid(value) || helper.message("invalid id")

        }),
        otp:joi.string(),
        file:{
          fieldname: joi.string(),
          originalname: joi.string(),
          encoding: joi.string(),
          mimetype: joi.string(),
          size: joi.number(),
          path: joi.string(),
          filename: joi.string(),
          finalpath:joi.string(),
          destination:joi.string(),
        },
}




export const validation = (schema) => {
  return async (req, res, next) => {
    const validationError = [];

   
    for (const key of Object.keys(schema)) {
      const validationResult = schema[key].validate(req[key], { abortEarly: false }); 
      if (validationResult.error) {
        validationError.push(...validationResult.error.details.map(err => ({
          key,
          message: err.message,
          path: err.path
        })));
      }
    }

   
    if (validationError.length) {
      return res.status(400).json({
        message: "Validation error",
        errors: validationError
      });
    }

  
    return next();
  }
}















//.pattern(/^(002|+2)?01[0125]\d{8}$/)
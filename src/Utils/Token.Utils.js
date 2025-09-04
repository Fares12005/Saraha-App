import jwt from "jsonwebtoken"
import { role } from "../DB/models/User.Model.js";
import { nanoid } from "nanoid";



export const signatureEnum = {admin:"Admin" , user:"User"}

export const logoutEnum = {
    
    logoutfromalldevices : "logoutfromalldevices",
    logout : " logout",
    stayloggedin : "stayloggedin"
}
 

export const signToken = ({payload = {} , signature , options = {expiresIn:"5d"}}) =>{
    return jwt.sign(payload , signature , options) 
}


export const verifyToken = (token = "" , signature) => {
    return jwt.verify(token , signature)
}




export const getSignature = async ({gitSignatureLevel = signatureEnum.user}) =>{
     let signature = {accessSignature:undefined , refreshSignature:undefined}

     switch(gitSignatureLevel){
          case signatureEnum.admin: 
          signature.accessSignature = process.env.ACCESS_ADMIN_SIGNATURE_TOKEN;
          signature.refreshSignature = process.env.REFRESH_ADMIN_SIGNATURE_TOKEN;
          break;

          case signatureEnum.user:
          signature.accessSignature = process.env.ACCESS_USER_SIGNATURE_TOKEN;
          signature.refreshSignature = process.env.REFRESH_USER_SIGNATURE_TOKEN;
          break;

          default:
          console.log("invalid signature level");
     }
     return signature
}

export const newtokenlogincref = async (user) =>{

    let signature = await getSignature({gitSignatureLevel:user.role != role.admin ? signatureEnum.user : signatureEnum.admin})
    

    const jwtid = nanoid()


          const Accesstoken = signToken({ payload:{id:user._id} , signature:signature.accessSignature , options:{expiresIn:"5d" , issuer:"saraha" , subject:"Austhintication" , jwtid}})
          const Refrechtoken = signToken({ payload:{id:user._id} , signature:signature.refreshSignature , options:{expiresIn:"10d" , issuer:"saraha" , subject:"Austhintication" , jwtid}})

          return {Accesstoken , Refrechtoken}
}




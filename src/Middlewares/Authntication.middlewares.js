import UserModel from "../DB/models/User.Model.js"
import TokenModel from "../DB/models/Token.Model.js"
import { getSignature, verifyToken } from "../Utils/Token.Utils.js"



export const tokenTypeEnum = {access:"access" , refresh:"refresh"}

 const decodedToken = async ({authntication , Typetoken = tokenTypeEnum.access , next})=>{


     const [Bearer , token] = authntication.split(" ") || [] 
     
     if( !Bearer || !token)
     return next(new Error("invalid token" , {cause:401}))

     //verify
    let signature = await getSignature({gitSignatureLevel:Bearer})
    

    if(!signature)
    return next(new Error("unauthorized" , {cause:401}))   

    const decoded = verifyToken(token , Typetoken === tokenTypeEnum.access ? signature.accessSignature : signature.refreshSignature)
    
    if(decoded.jti && await TokenModel.findOne({jti:decoded.jti}))
    return next(new Error("token is revoked" , {cause:401}))


    const user = await UserModel.findById(decoded.id)

    if(!user)
    return next(new Error("user not found" , {cause:404}))

    if(user.changeCredentialsTime?.getTime() > decoded.iat * 1000)
    return next(new Error("Token is expired" , {cause:401}))

     return {user , decoded};
}

export const authntication = ({Typetoken = tokenTypeEnum.access})=>{

    return async (req , res , next) =>{
     const {user ,  decoded} = await decodedToken({authntication:req.headers.authorization , Typetoken , next})
     

     req.user = user
     req.decoded = decoded

     return next() 
    }

}

export const authorization = ({accessRols = []})=>{

    return async (req , res , next) =>{
        if(!accessRols.includes(req.user.role))
        return next(new Error("unauthorized" , {cause:401}))

        return next()
    }

}



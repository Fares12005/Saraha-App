import UserModel, { provider } from "../../DB/models/User.Model.js"
import bcrypt from "bcrypt"
import { encrypt } from "../../Utils/encrypto.utils.js"
import {  logoutEnum, newtokenlogincref } from "../../Utils/Token.Utils.js"
import {OAuth2Client} from 'google-auth-library';
import { emailEvent } from "../../Utils/events.Utils.js";
import { nanoid } from "nanoid";
import TokenModel from "../../DB/models/Token.Model.js";















export const signup = ( async (req , res , next) =>{

    const {firstname , lastname , email , password , confirmPassword , phone , role} = req.body


  




        const user = await UserModel.findOne({email})
        if(user)
            return next(new Error("user already exist" , {cause:404}))

        // hash password
        const hashPassword = await bcrypt.hash(req.body.password , 12)

        //crypto
                
       const cryptoPhone = encrypt (phone)  

       // creat otp
       const otp = nanoid(6)

       //hash otp
       const hash = await bcrypt.hash(otp , 12)
       //const hashOtp = await bcrypt.hash(otp , 12)
      


       //send email
      emailEvent.emit("email" , {to:email})
        


        const userSignup = await UserModel.create({firstname , lastname , email , password:hashPassword , phone:cryptoPhone , role , provider:provider.system , confirmEmailOTP:hash  , confirmEmail:Date.now()})
        return res.status(200).json({meesages:'signup success' , user:userSignup})
   
})


export const login = (async (req , res , next) =>{
        
        const {email , password} = req.body

        const user = await UserModel.findOne({email})
        if(!user)
         return next(new Error("user not found"))

         const isMatch = await bcrypt.compare(password , user.password)
         if(!isMatch)
         return next(new Error("password not match"))


       const newCaradition = await newtokenlogincref(user)
         return res.status(200).json({meesages:'login success' , data:{newCaradition}})
})


 export const logout = async (req , res , next) =>{

  const {flage} = req.body

  switch (flage) {
    case logoutEnum.logoutfromalldevices:

        await UserModel.updateOne({_id:req.user._id} , {$set:{changeCredentialsTime:Date.now()}})
         
    break;

    default:
        await TokenModel.create({jti:req.decoded.jti , userId:req.user._id , expiresin:Date.now() - req.decoded.exp})
        break;
  }

  return res.status(200).json({meesages:'logout success'})

    }



export const confirmEmail = async (req , res , next) =>{

  const { email , otp} = req.body

  const user = await UserModel.findOne({email} , {confirmEmailOTP:true})
  if(!user)
   return next(new Error("user not found" , {cause:404}))

  if(user.confirmEmailOTP !== otp)
   return next(new Error("invalid otp" , {cause:401}))



  //update user
  await UserModel.updateOne({email } , {confirmEmail:Date.now() , $unset:{confirmEmailOTP:1}})
  return res.status(200).json({meesages:'email confirmed'})
  
}


async function verifyGoogleAccessToken(idToken) {
    const client = new OAuth2Client();
    const ticket = await client.verifyIdToken({
      idToken,
      audience: process.env.CLINT_ID,  
    });
    const payload = ticket.getPayload();
    return payload;
  }


export const loginWithEmail = async (req , res , next) =>{

   const {idToken} = req.body

   const {email , email_verified , picture , given_name , family_name} = await verifyGoogleAccessToken(idToken)
   if(!email_verified)
   return next(new Error("email not verified" , {cause:401}))

   const user = await UserModel.findOne({email})
   if(user){
    if(user.provider === provider.google){
              const newCaradition = await newtokenlogincref(user)

        return res.status(200).json({meesages:'login success' , data:{newCaradition}})
    }
   }

   const newUser = await UserModel.create({firstName:given_name , lastName:family_name , email , photo:picture , confirmEnail:Date.now() , provider:provider.google})

          const newCaradition = await newtokenlogincref(user)

   return res.status(200).json({meesages:'create success' , data:{newCaradition}})
    

};


export const refreshToken = async (req , res , next) =>{
      
      const user = req.user

      //role

       const newCaradition = await newtokenlogincref(user)

      return res.status(200).json({meesages:'refresh success' , data:{newCaradition}})


}


   

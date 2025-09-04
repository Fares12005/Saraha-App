import { v2 as cloudinary } from 'cloudinary';


   export const cloudly = () =>{

     cloudinary.config({ 
        cloud_name: process.env.CLOUD_NAME , 
        api_key: process.env.API_Key , 
        api_secret: process.env.API_SECRET 
    });

    return cloudinary
   }
    

    

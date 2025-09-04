import AuthRouter from "./Modules/Austh/Auth.controller.js"
import UserRouter from "./Modules/Users/Users.controller.js"
import MessageRouter from "./Modules/Messages/Messages.controller.js"
import connectDB from "./DB/Conniction.js"
import cors from "cors"
import path from "path"
import { attatchRoutingWithLogger } from "./Utils/logger/logger.js"
import { corspath } from "./Utils/cors/cors.js"
import helmet from "helmet"
import rateLimit from "express-rate-limit"


const bootstrap = async (app,express) =>{
    app.use(express.json());
    app.use( helmet());
    app.use(cors(corspath()));


    attatchRoutingWithLogger(app ,"/api/auth" , AuthRouter , "auth.logs")
    attatchRoutingWithLogger(app ,"/api/users" , UserRouter , "users.logs")
    attatchRoutingWithLogger(app ,"/api/messages" , MessageRouter , "messages.logs")

    app.get(`/` , (req , res) => {
        return res.status(200).json({message:"Welcome to Saraha App"})
    })

    const Limit = rateLimit({
        windowMs: 60*1000,
        limit:3,
        message:"Too many requests please try again later after 1 minute"
    })
    app.use(Limit);



    await connectDB();
    app.use("/uploads"  , express.static(path.resolve("./src/uplodes")))
    app.use("/api/auth" , AuthRouter)
    app.use("/api/users" , UserRouter)
    app.use("/api/messages" , MessageRouter)


    app.all("/*dummy" , (req , res ) => {
        res.status(404).send("Not Found")
    })



    app.use((err , req , res , next) => {
        const status = err.cause || 500
        res.status(status).json({message:"something went wrong" , error:err.message , stack:err.stack})
    })
}


export default bootstrap
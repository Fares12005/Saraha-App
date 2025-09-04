import { Router } from "express";
import * as MessageService from "./Messages.service.js"
import {cloudeUplode} from "../../Utils/Multer/cloude.multer.js"
import { fileValidation } from "../../Utils/Multer/multer.Utlis.js";
import { validation } from "../../Middlewares/Validation.middlewares.js";
import { messageValidation } from "../../Modules/Messages/messages.validation.js";
import {authntication, tokenTypeEnum} from "../../Middlewares/Authntication.middlewares.js"

const router = Router();


router.post(`/sender/:reciverId`, authntication({Typetoken:tokenTypeEnum.access}) , cloudeUplode({validation:[fileValidation.images]}).array("profileImage" , 5), validation(messageValidation) , MessageService.sendMessage)

export default router;
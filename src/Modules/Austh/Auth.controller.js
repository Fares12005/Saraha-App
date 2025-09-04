import { Router } from "express";
import * as AuthService from "../Austh/Auth.service.js";
import { authntication , tokenTypeEnum } from "../../Middlewares/Authntication.middlewares.js";
import { validation } from "../../Middlewares/Validation.middlewares.js";
import { idToken, loginvalidation, logoutValidation, SignUPvalidation } from "../Austh/Auth.validation.js";
const router = Router();


router.post('/signup' , validation(SignUPvalidation), AuthService.signup)
router.post('/login' , validation(loginvalidation), AuthService.login)
router.post('/logout' , validation(logoutValidation) , authntication({Typetoken:tokenTypeEnum.access}) , AuthService.logout)
router.post('/social-login' , validation(idToken), AuthService.loginWithEmail)
router.get(`/refresh-token` , authntication({Typetoken:tokenTypeEnum.refresh}), AuthService.refreshToken)
router.patch('/confirm-email' ,  AuthService.confirmEmail)

export default router;
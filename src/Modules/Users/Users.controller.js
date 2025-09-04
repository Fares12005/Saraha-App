import { Router } from "express";
import * as UserService from "./Users.service.js"
import { authntication, authorization, tokenTypeEnum } from "../../Middlewares/Authntication.middlewares.js"
import { endPoints } from "./user.authorization.js";
import {validation} from "../../Middlewares/Validation.middlewares.js"
import { CoverImageValidation, forgotPasswordValidation, freezeUserValidation, resetPasswordValidation, restoreUserValidation, shareprofailValidation, updateImageValidation, updatePasswordValidation, updateprofailValidation } from "./user.validation.js";
import { uplode } from "../../Utils/Multer/multer.Utlis.js";
import { fileValidation } from "../../Utils/Multer/multer.Utlis.js";

const router = Router();

router.get("/getProfail", authntication({Typetoken:tokenTypeEnum.access}) , authorization({accessRols: endPoints.getProfail}), UserService.getSingleUser) 
router.get(`/share-profile/:userId`, validation(shareprofailValidation), UserService.shareProfile)
router.patch(`/update-profile/:userId`, validation(updateprofailValidation) , UserService.updateProfile)
router.delete(`/Freeze-user/:userId` , validation(freezeUserValidation), authntication({Typetoken:tokenTypeEnum.access}) , authorization({accessRols: endPoints.freezeAccount}) , UserService.freezeUser)
router.patch(`/restore-user/:userId` , validation(restoreUserValidation) ,authntication({Typetoken:tokenTypeEnum.access}) , authorization({accessRols: endPoints.resortedAccount}) , UserService.restoreUser)
router.delete(`/delete-user` , authntication({Typetoken:tokenTypeEnum.access}) , authorization({accessRols: endPoints.freezeUser}) , UserService.freezeAccountUser)
router.patch(`/restore-userAccount` , authntication({Typetoken:tokenTypeEnum.access}) , authorization({accessRols: endPoints.restoreUser}) , UserService.resortedAccountUser)
router.delete(`/Hard-delete-user/:userId` , authntication({Typetoken:tokenTypeEnum.access}) , authorization({accessRols: endPoints.Harddeled_user}) , UserService.hardDeleteUser)
router.patch(`/update-password` , validation(updatePasswordValidation) ,authntication({Typetoken:tokenTypeEnum.access}) , authorization({accessRols: endPoints.updatepassword}) , UserService.updatePassword)
router.patch(`/forget-password` , validation(forgotPasswordValidation) , UserService.forgetPassword)
router.patch(`/reset-password` , validation(resetPasswordValidation) , UserService.resetPassword)
router.patch(`/update-profile-image` , authntication({Typetoken:tokenTypeEnum.access}) ,uplode({customPath:"user" , validation:[...fileValidation.images]}).single("profileImage"), validation(updateImageValidation) , UserService.updateProfileImage)
router.patch(`/Cover-profile-image` , authntication({Typetoken:tokenTypeEnum.access}) ,uplode({customPath:"user" , validation:[...fileValidation.images]}).array("profileImage" , 5), validation(CoverImageValidation) , UserService.updateCoverImage)


export default router;